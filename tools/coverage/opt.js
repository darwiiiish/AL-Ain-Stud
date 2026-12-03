// Camera-coverage optimizer for the Al Ain Stud model.
// Samples the site on a 1 m grid, generates wall / ceiling / pole mount candidates, tests line of sight
// with a BVH, then picks up to MAX_CAMS cameras greedily by newly covered (weighted) area.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshBVH, acceleratedRaycast, computeBoundsTree } from 'three-mesh-bvh';
THREE.Mesh.prototype.raycast = acceleratedRaycast;
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;

const DEG = Math.PI / 180;
const MAX_AREA = 120;        // area cameras ranked (the planner lets you pick any count up to this)
const DEFAULT_AREA = 15;
const PX_W = 2688;            // 4 MP sensor width (px)
const PPM = 62;               // EN 62676-4 "observe" pixel density (px/m)
const LENSES = [100, 60];     // horizontal FOV options (deg): 2.8 mm and 4 mm class
const ASPECT = 16 / 9;
const dmax = h => PX_W / (2 * PPM * Math.tan(h * DEG / 2));
const vfov = h => 2 * Math.atan(Math.tan(h * DEG / 2) / ASPECT) / DEG;
const log = (...a) => { console.log(...a); };

const WEIGHT = {
  Stall_Bedding_All: 1.5,
  BlockA_Aisle: 1.3, BlockB_Aisle_E1: 1.3, BlockB_Aisle_E2: 1.3, BlockB_Aisle_E3: 1.3, BlockB_Aisle_N: 1.3, BlockB_Aisle_W: 1.3,
  BlockB_Passage: 1.2, BlockB_Passage_Mid: 1.2, BlockA_WashArea: 1.2, BlockB_WashArea: 1.2,
  BlockA_TackRoom: 1.0, BlockB_TackRoom: 1.0, BlockA_FeedingStorage: 1.0, BlockB_Store: 0.8,
  Courtyard_Paddock_Sand: 1.0, Lunging_Ring_Floor: 1.0, Outdoor_Arena_Sand: 1.0, Warmup_Area_Sand: 1.0,
  Lockers_Forecourt: 1.0, Lockers_TieBays: 1.0,
  Parking_Surface: 0.7, Service_Yard: 0.6,
  Svc_Elec_Rack: 0.6, Svc_Generator: 0.6, Svc_Storage: 0.5, Svc_WaterTreatment: 0.5,
  Site_Ground: 0.6,
  // private / living space: never covered
  Staff_Villa: 0, Grooms_Residence: 0, Majlis: 0, Majlis_Dining: 0, Majlis_Entrance: 0, Majlis_Kitchen: 0,
  BlockA_WC_Utility: 0, Svc_Kitchen: 0, Svc_Office_Changing: 0,
};
const FLOOR_NAMES = new Set([...Object.keys(WEIGHT)]);
const NON_BLOCK = /^(Site_Ground|Desert_Surround|Horse_|Windows_Glass|Aisle_Light_Fixtures|Plaque|Parking_Bay_Line|Doors_Steel_Frames_Bars)/; // grilles are see-through

function toFloat(src, m) {
  const g = new THREE.BufferGeometry(); const p = src.attributes.position;
  const P = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { P[i * 3] = p.getX(i); P[i * 3 + 1] = p.getY(i); P[i * 3 + 2] = p.getZ(i); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const I = src.index ? Uint32Array.from({ length: src.index.count }, (_, i) => src.index.getX(i)) : Uint32Array.from({ length: p.count }, (_, i) => i);
  g.setIndex(new THREE.BufferAttribute(I, 1)); g.applyMatrix4(m); return g;
}

async function run() {
  const t0 = performance.now();
  const bin = Uint8Array.from(atob(window.STABLE_GLB_B64), c => c.charCodeAt(0));
  await MeshoptDecoder.ready;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await new Promise((res, rej) => loader.parse(bin.buffer, '', res, rej));
  gltf.scene.updateMatrixWorld(true);
  const block = [], blockNames = [], floors = [];
  const meshes = []; gltf.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
  const named = {};   // raw world geometry by node name, for the box (stall) analysis
  for (const o of meshes) {
    const name = (o.parent && o.parent !== gltf.scene) ? o.parent.name : o.name;
    const g = toFloat(o.geometry, o.matrixWorld);
    if (/^(Stall_Bedding_All|Stall_Feeders_WaterBowls|Stall_HayRacks|Plaque_[AB]\d+_[ab])$/.test(name)) (named[name] = named[name] || []).push(g);
    if (FLOOR_NAMES.has(name)) {
      const fm = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); fm.name = name; g.computeBoundsTree(); floors.push(fm);
      continue;
    }
    if (NON_BLOCK.test(name)) continue;
    block.push(g); blockNames.push([name, g.index.count / 3]);
  }
  // merged blocker BVH, with triangle -> source name lookup
  const merged = mergeGeometries(block, false);
  const triName = []; let acc = 0; for (const [n, c] of blockNames) { acc += c; triName.push([acc, n]); }
  const nameOfTri = f => { for (const [end, n] of triName) if (f < end) return n; return '?'; };
  const bvh = new MeshBVH(merged);
  const ray = new THREE.Ray();
  const hit = (o, d, far) => { ray.origin.copy(o); ray.direction.copy(d); const h = bvh.raycastFirst(ray, THREE.DoubleSide); return h && h.distance <= far ? h : null; };
  const rc = new THREE.Raycaster(); rc.firstHitOnly = true;
  const zoneAt = (x, z) => { rc.set(new THREE.Vector3(x, 0.6, z), new THREE.Vector3(0, -1, 0)); rc.far = 1.2; const h = rc.intersectObjects(floors, false)[0]; return h ? h.object.name : null; };
  log('model', ((performance.now() - t0) / 1000).toFixed(1) + 's');
  const boxes = findBoxes(named);
  if (window.__debugBoxes) { window.__result = { boxes: boxes.map(b => ({ id: b.id, rect: b.rect, feeders: b.feeders.map(f => f.c) })) }; return; }
  const boxCams = planBoxCams(boxes, hit);
  log('box cameras', boxCams.length, 'full view', boxCams.filter(b => b.cover >= 0.95).length, 'feed+water seen', boxCams.filter(b => b.feed >= 0.999).length);

  // ---- sample points (1 m grid, 1.0 m above floor)
  const pts = []; // {x,y,z,w,zone}
  const dirs4 = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)];
  const DOWN = new THREE.Vector3(0, -1, 0), UP = new THREE.Vector3(0, 1, 0);
  const validFloor = (x, z) => {
    const p = new THREE.Vector3(x, 1.0, z);
    let n = 0; for (const d of dirs4) if (hit(p, d, 0.18)) n++;
    if (n >= 2) return false;
    const h = hit(new THREE.Vector3(x, 2.95, z), DOWN, 3);
    if (h && h.point.y > 1.25) return false; // under a solid object / inside a wall
    return true;
  };
  for (let ix = 0; ix <= 104; ix++) for (let iz = 0; iz <= 45; iz++) {
    const x = -52.2 + ix, z = -22.8 + iz;
    const zone = zoneAt(x, z); if (!zone) continue;
    const w = WEIGHT[zone] ?? 0.5;
    if (!validFloor(x, z)) continue;
    pts.push({ x, y: 1.0, z, w, zone });
  }
  const covPts = pts.filter(p => p.w > 0);
  log('points', pts.length, 'to cover', covPts.length);

  // ---- mount candidates
  const cands = []; const seen = new Set();
  const addCand = (c) => { const k = `${c.kind}|${Math.round(c.x / 1.5)}|${Math.round(c.z / 1.5)}|${Math.round(c.ny || 0)}|${Math.round(c.nx || 0)}`; if (seen.has(k)) return; seen.add(k); cands.push(c); };
  for (let ix = 0; ix <= 104; ix++) for (let iz = 0; iz <= 45; iz++) {
    const x = -52.2 + ix, z = -22.8 + iz;
    const zone = zoneAt(x, z); if (!zone) continue;
    {
      const h = hit(new THREE.Vector3(x, 2.6, z), UP, 3.2);
      const inWall = dirs4.filter(d => hit(new THREE.Vector3(x, 2.6, z), d, 0.25)).length >= 2;
      if (h && !inWall && (WEIGHT[zone] ?? 0.5) > 0 && /^(Roof_|FlatRoof_)/.test(nameOfTri(h.faceIndex))) addCand({ kind: 'ceiling', x, y: Math.min(h.point.y - 0.12, 3.6), z, zone });
    }
    if (!validFloor(x, z)) continue;
    // wall mounts
    for (const H of [2.7, 2.2]) {
      let got = false;
      for (const d of dirs4) {
        const h = hit(new THREE.Vector3(x, H, z), d, 0.75); if (!h) continue;
        const nm = nameOfTri(h.faceIndex); if (!/^(Walls_|Lintels_|Roof_.*_GableWalls)/.test(nm)) continue;
        // the face's outward normal points back toward the sample
        const nx = -d.x, nz = -d.z;
        addCand({ kind: 'wall', x: h.point.x + nx * 0.22, y: H, z: h.point.z + nz * 0.22, nx, nz, zone });
        got = true;
      }
      if (got) break;
    }
    // ceiling mounts (every 2 m)
    if (ix % 2 === 0 && iz % 2 === 0) {
      const h = hit(new THREE.Vector3(x, 2.6, z), UP, 3.2);
      if (!h && /^(Site_Ground|Parking_Surface|Service_Yard)$/.test(zone) && ix % 4 === 0 && iz % 4 === 0) addCand({ kind: 'pole', x, y: 4.5, z, zone });
    }
  }
  log('candidates', cands.length, { wall: cands.filter(c => c.kind === 'wall').length, ceiling: cands.filter(c => c.kind === 'ceiling').length, pole: cands.filter(c => c.kind === 'pole').length });

  // ---- line of sight
  const RMAX = dmax(Math.min(...LENSES));
  const P = new Float32Array(covPts.length * 3); covPts.forEach((p, i) => { P[i * 3] = p.x; P[i * 3 + 1] = p.y; P[i * 3 + 2] = p.z; });
  const o = new THREE.Vector3(), d = new THREE.Vector3();
  for (const c of cands) {
    const vis = [];
    for (let i = 0; i < covPts.length; i++) {
      const dx = P[i * 3] - c.x, dy = P[i * 3 + 1] - c.y, dz = P[i * 3 + 2] - c.z;
      const L = Math.hypot(dx, dy, dz); if (L > RMAX || L < 0.5) continue;
      if (c.kind === 'wall' && dx * c.nx + dz * c.nz < 0.05 * L) continue; // behind the wall
      o.set(c.x, c.y, c.z); d.set(dx / L, dy / L, dz / L);
      ray.origin.copy(o); ray.direction.copy(d);
      const h = bvh.raycastFirst(ray, THREE.DoubleSide);
      if (h && h.distance < L - 0.15) continue;
      vis.push(i);
    }
    c.vis = Int32Array.from(vis);
  }
  log('line of sight', ((performance.now() - t0) / 1000).toFixed(1) + 's');

  // ---- orientation configs
  const configs = [];
  for (let ci = 0; ci < cands.length; ci++) {
    const c = cands[ci]; if (!c.vis.length) continue;
    let yaws;
    if (c.kind === 'wall') { const base = Math.atan2(-c.nz, c.nx) / DEG; yaws = [-75, -50, -25, 0, 25, 50, 75].map(a => base + a); }
    else yaws = [0, 45, 90, 135, 180, 225, 270, 315];
    const tilts = c.kind === 'ceiling' ? [30, 50, 70] : [12, 25, 40];
    for (const yaw of yaws) for (const tilt of tilts) for (const hf of LENSES) {
      const f = new THREE.Vector3(Math.cos(tilt * DEG) * Math.cos(yaw * DEG), -Math.sin(tilt * DEG), -Math.cos(tilt * DEG) * Math.sin(yaw * DEG));
      const r = new THREE.Vector3().crossVectors(f, UP).normalize(), u = new THREE.Vector3().crossVectors(r, f);
      const th = Math.tan(hf * DEG / 2), tv = Math.tan(vfov(hf) * DEG / 2), R = dmax(hf);
      const cov = [];
      for (const i of c.vis) {
        const dx = P[i * 3] - c.x, dy = P[i * 3 + 1] - c.y, dz = P[i * 3 + 2] - c.z;
        const zf = dx * f.x + dy * f.y + dz * f.z; if (zf < 0.3) continue;
        if (Math.hypot(dx, dy, dz) > R) continue;
        const xr = dx * r.x + dy * r.y + dz * r.z, yu = dx * u.x + dy * u.y + dz * u.z;
        if (Math.abs(xr) > th * zf || Math.abs(yu) > tv * zf) continue;
        cov.push(i);
      }
      if (cov.length < 4) continue;
      configs.push({ ci, yaw, tilt, hf, cov: Int32Array.from(cov) });
    }
  }
  log('configs', configs.length, ((performance.now() - t0) / 1000).toFixed(1) + 's');

  // ---- lazy greedy weighted max coverage
  const W = Float32Array.from(covPts.map(p => p.w));
  const covered = new Uint8Array(covPts.length);
  // points a box camera already sees do not need an area camera
  const pre = new Uint8Array(covPts.length);
  covPts.forEach((p, i) => { if (p.zone === 'Stall_Bedding_All' && boxCams.some(b => seesPoint(b, new THREE.Vector3(p.x, p.y, p.z), hit))) pre[i] = 1; });
  covered.set(pre);
  log('stall points seen by box cameras', pre.reduce((a, b) => a + b, 0), 'of', covPts.filter(p => p.zone === 'Stall_Bedding_All').length);
  const cost = k => cands[k].kind === 'pole' ? 1.6 : 1.0;
  const gainOf = cf => { let g = 0; for (const i of cf.cov) if (!covered[i]) g += W[i]; return g / cost(cf.ci); };
  for (const cf of configs) cf.ub = gainOf(cf);
  configs.sort((a, b) => b.ub - a.ub);
  // Greedy ranking: each camera is the one adding the most still-uncovered (weighted) area.
  // The best layout for n area cameras is then simply the first n, so the planner can change the count instantly.
  let wsumAll = 0, wpre = 0; covPts.forEach((p, i) => { wsumAll += p.w; if (pre[i]) wpre += p.w; });
  const chosen = [], curve = [+(wpre / wsumAll * 100).toFixed(1)];
  let wcovRun = wpre;
  while (chosen.length < MAX_AREA) {
    let best = null;
    for (;;) {
      configs.sort((a, b) => b.ub - a.ub);
      const top = configs[0]; top.ub = gainOf(top);
      if (top.ub >= (configs[1] ? configs[1].ub : 0)) { best = top; break; }
    }
    if (!best || best.ub < 0.3) break;
    for (const i of best.cov) if (!covered[i]) { covered[i] = 1; wcovRun += W[i]; }
    chosen.push(best); best.ub = -1;
    curve.push(+(wcovRun / wsumAll * 100).toFixed(1));
  }
  log('ranked', chosen.length, 'coverage at', DEFAULT_AREA, '=', curve[Math.min(DEFAULT_AREA, chosen.length)], '% | at', chosen.length, '=', curve[chosen.length], '%');
  // stats for the default count
  covered.set(pre); for (const cf of chosen.slice(0, DEFAULT_AREA)) for (const i of cf.cov) covered[i] = 1;

  // ---- results
  const zoneStats = {};
  covPts.forEach((p, i) => { const s = zoneStats[p.zone] || (zoneStats[p.zone] = { n: 0, c: 0 }); s.n++; if (covered[i]) s.c++; });
  let wsum = 0, wcov = 0; covPts.forEach((p, i) => { wsum += p.w; if (covered[i]) wcov += p.w; });
  const cams = chosen.map((cf, k) => {
    const c = cands[cf.ci];
    const zc = {}; for (const i of cf.cov) zc[covPts[i].zone] = (zc[covPts[i].zone] || 0) + W[i];
    const main = Object.entries(zc).sort((a, b) => b[1] - a[1])[0][0];
    return { kind: c.kind, pos: [+c.x.toFixed(2), +c.y.toFixed(2), +c.z.toFixed(2)], yaw: +(((cf.yaw + 180) % 360 + 360) % 360 - 180).toFixed(1), tilt: cf.tilt, hfov: cf.hf, range: +Math.min(dmax(cf.hf), 30).toFixed(0), zone: main, points: cf.cov.length };
  });
  const boxCov = boxCams.map(b => { const out = []; covPts.forEach((q, i) => { if (seesPoint(b, new THREE.Vector3(q.x, q.y, q.z), hit)) out.push(i); }); return out; });
  const result = { cells: covPts.map(q => [q.x, q.z]), areaCov: chosen.map(cf => Array.from(cf.cov)), boxCov, curve, boxCams: boxCams.map(b => ({ id: b.id, pos: b.pos, yaw: b.yaw, tilt: b.tilt, hfov: b.hfov, spot: b.spot, cover: +(b.cover * 100).toFixed(1), feed: +(b.feed * 100).toFixed(1), rims: +(b.rims * 100).toFixed(1) })), cams, coverage: curve[Math.min(DEFAULT_AREA, chosen.length)], pointsCovered: covered.reduce((a, b) => a + b, 0), points: covPts.length, zoneStats, seconds: +((performance.now() - t0) / 1000).toFixed(1) };
  window.__result = result; log('done', result.coverage, '%');
  showPlan(result);
}
run().catch(e => { window.__error = String(e.stack || e); console.error(e); });

// ---- plan.js output (paste into Reports/cams_loc/source/plan.js, then npm run bundle)
const LABEL = {
  BlockA_Aisle: 'Block A aisle', BlockA_FeedingStorage: 'Block A feed store', BlockA_TackRoom: 'Block A tack room', BlockA_WashArea: 'Block A wash bay',
  BlockB_Aisle_E1: 'Block B aisle E1', BlockB_Aisle_E2: 'Block B aisle E2', BlockB_Aisle_E3: 'Block B aisle E3', BlockB_Aisle_N: 'Block B north aisle', BlockB_Aisle_W: 'Block B west aisle',
  BlockB_Passage: 'Block B passage', BlockB_Passage_Mid: 'Block B cross passage', BlockB_Store: 'Block B store', BlockB_TackRoom: 'Block B tack room', BlockB_WashArea: 'Block B wash bay',
  Courtyard_Paddock_Sand: 'Courtyard paddock', Lockers_Forecourt: 'Lockers forecourt', Lockers_TieBays: 'Tie bays', Lunging_Ring_Floor: 'Lunging ring', Outdoor_Arena_Sand: 'Arena',
  Parking_Surface: 'Parking', Service_Yard: 'Service yard', Warmup_Area_Sand: 'Warm-up area', Svc_Elec_Rack: 'Electrical room', Svc_Generator: 'Generator room', Svc_Storage: 'Service store', Svc_WaterTreatment: 'Water treatment',
};
function label(c) {
  const [x, , z] = c.pos;
  if (c.zone === 'Stall_Bedding_All') return (x < 0 ? 'Block A' : 'Block B') + ' stalls';
  if (c.zone === 'Site_Ground') { const ns = z < -8 ? 'north' : z > 8 ? 'south' : '', ew = x < -18 ? 'west' : x > 18 ? 'east' : ''; return 'Site ' + (ns && ew ? ns + '-' + ew : ns || ew || 'centre'); }
  return LABEL[c.zone] || c.zone;
}
function showPlan(r) {
  // area cameras stay in ranked order (best first); names count up within each area in that order
  const tot = {}, cnt = {}; r.cams.forEach(c => { const l = label(c); tot[l] = (tot[l] || 0) + 1; });
  const area = r.cams.map(c => { const l = label(c); cnt[l] = (cnt[l] || 0) + 1;
    return { name: l + (tot[l] > 1 ? ' ' + cnt[l] : ''), type: c.kind === 'ceiling' ? 'dome' : 'bullet', mount: c.kind, pos: c.pos, yaw: c.yaw, tilt: c.tilt, hfov: c.hfov, range: c.range }; });
  // one indoor dome per box, high on the wall, seeing the whole box with the feeder and water bowl
  const boxes = r.boxCams.map(b => ({ name: `Box ${b.id}`, box: true, type: 'dome', mount: 'wall', pos: b.pos, yaw: b.yaw, tilt: b.tilt, hfov: b.hfov, range: 6 }));
  const minView = Math.min(...r.boxCams.map(b => b.cover));
  const row = o => '  ' + JSON.stringify(o).replace(/,/g, ', ').replace(/":/g, '": ');
  const src = `// Camera plan generated by a coverage optimizer over the site model (tools/coverage):
// 1 m sample grid at 1 m height, line of sight against walls and roofs, 4 MP sensor at 62 px/m (EN 62676-4 "observe"),
// living quarters, WCs, kitchens and offices excluded for privacy.
// Area cameras are ranked: each adds the most still-uncovered area, so the best layout for n cameras is the first n.
// Every box camera sees all food and water surfaces in its box and ${minView}-100% of the box.
export const DEFAULT_AREA = ${DEFAULT_AREA};
// weighted coverage (%) of the whole site with n area cameras plus all box cameras, n = 0, 1, 2, ...
export const PLAN_COVERAGE = [${r.curve.join(', ')}];
export const PLAN_AREA = [
${area.map(row).join(',\n')}
];
export const PLAN_BOXES = [
${boxes.map(row).join(',\n')}
];
`;
  document.body.innerHTML = `<h3>${area.length} ranked area cameras + ${boxes.length} box cameras · ${r.curve[Math.min(DEFAULT_AREA, area.length)]}% with ${DEFAULT_AREA} area cameras · ${r.seconds} s</h3><p>Copy this into Reports/cams_loc/source/plan.js, then run <code>npm run bundle</code> in tools/ and <code>python tools/export_views.py</code>.</p><textarea style="width:100%;height:70vh">${src}</textarea>`;
  window.__planSource = src;
  // assets/coverage_data.js: the ground each planned camera sees, keyed by camera pose (same key as the planner)
  const key = o => [o.pos[0].toFixed(2), o.pos[1].toFixed(2), o.pos[2].toFixed(2), (+o.yaw).toFixed(1), (+o.tilt).toFixed(1), (+o.hfov).toFixed(0)].join('|');
  const cams = {};
  area.forEach((o, i) => { cams[key(o)] = r.areaCov[i]; });
  boxes.forEach((o, i) => { cams[key(o)] = r.boxCov[i]; });
  window.__coverageSource = `// Ground seen by every planned camera (1 m cells at 1 m height, walls and roofs block the view). Made by tools/coverage.\nwindow.HCS_COVERAGE = ${JSON.stringify({ cell: 1, cells: r.cells, cams })};\n`;
}

// ---- boxes: split the merged stall floors / feeders into connected pieces and name them from the door plaques
function components(geoms) {
  const out = [];
  for (const g of geoms) {
    const P = g.attributes.position.array, I = g.index.array, nT = I.length / 3;
    const key = v => `${Math.round(P[v * 3] * 50)},${Math.round(P[v * 3 + 1] * 50)},${Math.round(P[v * 3 + 2] * 50)}`;
    const parent = Int32Array.from({ length: nT }, (_, i) => i);
    const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    const owner = new Map();
    for (let t = 0; t < nT; t++) for (let k = 0; k < 3; k++) {
      const kk = key(I[t * 3 + k]); const o = owner.get(kk);
      if (o === undefined) owner.set(kk, t); else parent[find(t)] = find(o);
    }
    const groups = new Map();
    for (let t = 0; t < nT; t++) { const r = find(t); let b = groups.get(r); if (!b) groups.set(r, b = new THREE.Box3()); for (let k = 0; k < 3; k++) { const v = I[t * 3 + k]; b.expandByPoint(new THREE.Vector3(P[v * 3], P[v * 3 + 1], P[v * 3 + 2])); } }
    out.push(...groups.values());
  }
  return out;
}
function findBoxes(named) {
  const floorsB = components(named.Stall_Bedding_All || []).filter(b => (b.max.x - b.min.x) > 1.5 && (b.max.z - b.min.z) > 1.5);
  // merge pieces that belong to the same floor (bedding may be several overlapping patches)
  const rects = [];
  for (const b of floorsB) {
    const r = rects.find(q => b.min.x < q.max.x - 0.3 && b.max.x > q.min.x + 0.3 && b.min.z < q.max.z - 0.3 && b.max.z > q.min.z + 0.3);
    if (r) r.union(b); else rects.push(b.clone());
  }
  for (let i = 0; i < rects.length; i++) {
    const r = rects[i], wx = r.max.x - r.min.x, wz = r.max.z - r.min.z;
    const n = Math.round(Math.max(wx, wz) / 3.9);
    if (n > 1) {
      rects.splice(i, 1);
      for (let k = 0; k < n; k++) {
        const b = r.clone();
        if (wx > wz) { b.min.x = r.min.x + wx * k / n; b.max.x = r.min.x + wx * (k + 1) / n; } else { b.min.z = r.min.z + wz * k / n; b.max.z = r.min.z + wz * (k + 1) / n; }
        rects.splice(i + k, 0, b);
      }
      i += n - 1;
    }
  }
  const feeders = components(named.Stall_Feeders_WaterBowls || []).map(b => ({ box: b, c: b.getCenter(new THREE.Vector3()) }));
  const plaques = Object.entries(named).filter(([n]) => /^Plaque_/.test(n)).map(([n, gs]) => {
    const b = new THREE.Box3(); gs.forEach(g => { g.computeBoundingBox(); b.union(g.boundingBox); });
    return { id: n.match(/^Plaque_([AB]\d+)_/)[1], c: b.getCenter(new THREE.Vector3()) };
  });
  const distRect = (r, p) => Math.hypot(Math.max(r.min.x - p.x, 0, p.x - r.max.x), Math.max(r.min.z - p.z, 0, p.z - r.max.z));
  const used = new Set();
  const boxes = rects.map(r => {
    const near = plaques.filter(q => !used.has(q.id)).map(q => ({ q, d: distRect(r, q.c) })).sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 1.5) used.add(near.q.id);
    return { rect: { x0: r.min.x, x1: r.max.x, z0: r.min.z, z1: r.max.z }, id: near && near.d < 1.5 ? near.q.id : null, plaque: near?.q.c,
      feeders: [] };
  });
  // each feeder / bowl belongs to the one box it sits in (a shared partition carries the neighbour's too)
  for (const f of feeders) {
    const own = boxes.map(b => ({ b, d: distRect({ min: { x: b.rect.x0, z: b.rect.z0 }, max: { x: b.rect.x1, z: b.rect.z1 } }, f.c) })).sort((a, c) => a.d - c.d)[0];
    if (own && own.d < 0.35) own.b.feeders.push(f);
  }
  return boxes.sort((a, b) => (a.id || 'Z').localeCompare(b.id || 'Z', 'en', { numeric: true }));
}

// ---- one indoor camera per box: best upper corner, aim and lens for full view including feeder and water bowl
function frustumOf(yaw, tilt, hf) {
  const f = new THREE.Vector3(Math.cos(tilt * DEG) * Math.cos(yaw * DEG), -Math.sin(tilt * DEG), -Math.cos(tilt * DEG) * Math.sin(yaw * DEG));
  const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f);
  return { f, r, u, th: Math.tan(hf * DEG / 2), tv: Math.tan(vfov(hf) * DEG / 2) };
}
function inView(cam, F, p, maxD = 9) {
  const d = p.clone().sub(cam); const zf = d.dot(F.f); if (zf < 0.15 || d.length() > maxD) return false;
  return Math.abs(d.dot(F.r)) <= F.th * zf && Math.abs(d.dot(F.u)) <= F.tv * zf;
}
function clearLine(cam, p, hit) { const d = p.clone().sub(cam), L = d.length(); const h = hit(cam, d.divideScalar(L), L); return !h || h.distance > L - 0.08; }
function seesPoint(b, p, hit) {
  const cam = new THREE.Vector3(...b.pos); if (!b.F) b.F = frustumOf(b.yaw, b.tilt, b.hfov);
  return inView(cam, b.F, p) && clearLine(cam, p, hit);
}
function planBoxCams(boxes, hit) {
  const out = [];
  for (const bx of boxes) {
    const R = bx.rect, cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
    const pts = [];
    for (let x = R.x0 + 0.25; x <= R.x1 - 0.2; x += 0.35) for (let z = R.z0 + 0.25; z <= R.z1 - 0.2; z += 0.35) for (const y of [0.4, 1.1, 1.7]) pts.push(new THREE.Vector3(x, y, z));
    const feed = [];
    // the food / water surface: just above the top of each feeder and bowl, centre and two corners
    const centres = [];
    for (const f of bx.feeders) { const b = f.box, y = b.max.y + 0.03; centres.push(new THREE.Vector3(f.c.x, y, f.c.z)); feed.push(new THREE.Vector3(b.min.x + 0.04, y, b.min.z + 0.04), new THREE.Vector3(b.max.x - 0.04, y, b.max.z - 0.04)); }
    const fc = bx.feeders.length ? bx.feeders.reduce((a, f) => a.add(f.c), new THREE.Vector3()).divideScalar(bx.feeders.length) : new THREE.Vector3(cx, 1, cz);
    let best = null;
    const spots = [[R.x0 + 0.22, R.z0 + 0.22], [R.x1 - 0.22, R.z0 + 0.22], [R.x0 + 0.22, R.z1 - 0.22], [R.x1 - 0.22, R.z1 - 0.22],
      [cx, R.z0 + 0.2], [cx, R.z1 - 0.2], [R.x0 + 0.2, cz], [R.x1 - 0.2, cz]];
    for (const [sx, sz] of spots) for (const h of [2.6, 2.9]) {
      const cam = new THREE.Vector3(sx, h, sz);
      if (!hit(cam, new THREE.Vector3(0, 1, 0), 3)) continue;                          // must be under a roof
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, c]) => hit(cam, new THREE.Vector3(a, 0, c), 0.1)).length >= 2) continue; // not inside a wall
      const visP = pts.map(p => clearLine(cam, p, hit)), visF = feed.map(p => clearLine(cam, p, hit)), visC = centres.map(p => clearLine(cam, p, hit));
      for (const k of [0, 0.25, 0.45]) {
        const tgt = new THREE.Vector3(cx, 0.7, cz).lerp(new THREE.Vector3(fc.x, 0.7, fc.z), k);
        const d = tgt.clone().sub(cam); const yaw = Math.atan2(-d.z, d.x) / DEG, tilt = Math.atan2(-d.y, Math.hypot(d.x, d.z)) / DEG;
        for (const hf of [90, 100, 110, 120]) {
          const F = frustumOf(yaw, tilt, hf);
          let c = 0; pts.forEach((p, i) => { if (visP[i] && inView(cam, F, p)) c++; });
          let fv = 0; feed.forEach((p, i) => { if (visF[i] && inView(cam, F, p)) fv++; });
          let cv = 0; centres.forEach((p, i) => { if (visC[i] && inView(cam, F, p)) cv++; });
          const cover = c / pts.length, fd = feed.length ? fv / feed.length : 1, cd = centres.length ? cv / centres.length : 1;
          // food and water surfaces in view come first, then the whole box, then the bowl rims; narrower lens wins a tie
          const score = 4 * cd + cover + 0.5 * fd - hf * 0.0008;
          if (!best || score > best.score) best = { score, cover, feed: cd, rims: fd, spot: spots.findIndex(q => q[0] === sx && q[1] === sz) < 4 ? 'corner' : 'mid-wall', pos: cam.toArray().map(v => +v.toFixed(2)), yaw: +yaw.toFixed(1), tilt: +tilt.toFixed(1), hfov: hf };
        }
      }
    }
    if (best) out.push({ id: bx.id, ...best });
  }
  return out;
}
