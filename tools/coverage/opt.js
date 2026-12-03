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
const MAX_CAMS = 60;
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
  for (const o of meshes) {
    const name = (o.parent && o.parent !== gltf.scene) ? o.parent.name : o.name;
    const g = toFloat(o.geometry, o.matrixWorld);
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
  const cost = k => cands[k].kind === 'pole' ? 1.6 : 1.0;
  const gainOf = cf => { let g = 0; for (const i of cf.cov) if (!covered[i]) g += W[i]; return g / cost(cf.ci); };
  for (const cf of configs) cf.ub = gainOf(cf);
  configs.sort((a, b) => b.ub - a.ub);
  const chosen = [];
  while (chosen.length < MAX_CAMS) {
    // lazy evaluation: refresh the top until it stays on top
    let best = null;
    for (;;) {
      configs.sort((a, b) => b.ub - a.ub);
      const top = configs[0]; top.ub = gainOf(top);
      if (top.ub >= (configs[1] ? configs[1].ub : 0)) { best = top; break; }
    }
    if (!best || best.ub < 2.5) break;
    for (const i of best.cov) covered[i] = 1;
    chosen.push(best); best.ub = -1;
  }

  // ---- swap improvement: replace any camera when another config adds more unique coverage
  const cnt = new Uint16Array(covPts.length);
  for (const cf of chosen) for (const i of cf.cov) cnt[i]++;
  const uniqueGain = cf => { let g = 0; for (const i of cf.cov) if (cnt[i] === 0) g += W[i]; return g / cost(cf.ci); };
  for (let pass = 0; pass < 4; pass++) {
    let swaps = 0;
    for (let k = 0; k < chosen.length; k++) {
      const cur = chosen[k];
      for (const i of cur.cov) cnt[i]--;
      const curGain = uniqueGain(cur);
      let best = cur, bg = curGain;
      for (const cf of configs) { if (cf === cur || chosen.includes(cf)) continue; const g = uniqueGain(cf); if (g > bg + 0.5) { bg = g; best = cf; } }
      chosen[k] = best; for (const i of best.cov) cnt[i]++;
      if (best !== cur) swaps++;
    }
    log('swap pass', pass, 'swaps', swaps);
    if (!swaps) break;
  }
  covered.fill(0); for (let i = 0; i < cnt.length; i++) covered[i] = cnt[i] > 0 ? 1 : 0;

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
  const result = { cams, coverage: +(wcov / wsum * 100).toFixed(1), pointsCovered: covered.reduce((a, b) => a + b, 0), points: covPts.length, zoneStats, seconds: +((performance.now() - t0) / 1000).toFixed(1) };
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
  const cams = [...r.cams].sort((a, b) => a.pos[0] - b.pos[0] || a.pos[2] - b.pos[2]);
  const tot = {}, cnt = {}; cams.forEach(c => { const l = label(c); tot[l] = (tot[l] || 0) + 1; });
  const out = cams.map((c, i) => { const l = label(c); cnt[l] = (cnt[l] || 0) + 1;
    return { id: i + 1, name: l + (tot[l] > 1 ? ' ' + cnt[l] : ''), type: c.kind === 'ceiling' ? 'dome' : 'bullet', mount: c.kind, pos: c.pos, yaw: c.yaw, tilt: c.tilt, hfov: c.hfov, range: c.range }; });
  const src = `// Camera plan generated by a coverage optimizer over the site model:\n// 1 m sample grid at 1 m height, line of sight against walls and roofs, 4 MP sensor at 62 px/m (EN 62676-4 "observe"),\n// living quarters, WCs, kitchens and offices excluded for privacy. ${r.coverage}% weighted coverage with ${out.length} cameras.\nexport const PLAN_CAMS = [\n${out.map(o => '  ' + JSON.stringify(o).replace(/,/g, ', ').replace(/":/g, '": ')).join(',\n')}\n];\n`;
  document.body.innerHTML = `<h3>${out.length} cameras · ${r.coverage}% weighted coverage · ${r.seconds} s</h3><p>Copy this into Reports/cams_loc/source/plan.js, then run <code>npm run bundle</code> in tools/.</p><textarea style="width:100%;height:70vh">${src}</textarea>`;
  window.__planSource = src;
}
