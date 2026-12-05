// npm run spots: finds every wall spot in the site model where a network switch can be fixed, and writes
// Reports/cams_loc/source/switch_spots.js. A spot is a wall at 2.2 m in a sheltered, service-friendly room:
// aisles, passages, tack rooms, stores, feed store, electrical / service rooms. Never inside a horse box,
// a wash bay or living quarters. The planner only places switches on these spots.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshBVH, acceleratedRaycast, computeBoundsTree } from 'three-mesh-bvh';

THREE.Mesh.prototype.raycast = acceleratedRaycast;
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, '..', 'Reports', 'cams_loc');
const ROOMS = {
  BlockA_Aisle: 'Block A aisle', BlockB_Aisle_E1: 'Block B aisle E1', BlockB_Aisle_E2: 'Block B aisle E2', BlockB_Aisle_E3: 'Block B aisle E3',
  BlockB_Aisle_N: 'Block B north aisle', BlockB_Aisle_W: 'Block B west aisle', BlockB_Passage: 'Block B passage', BlockB_Passage_Mid: 'Block B cross passage',
  BlockA_TackRoom: 'Block A tack room', BlockB_TackRoom: 'Block B tack room', BlockA_FeedingStorage: 'Block A feed store', BlockB_Store: 'Block B store',
  Svc_Elec_Rack: 'Electrical room', Svc_Storage: 'Service store', Svc_Generator: 'Generator room', Lockers_TieBays: 'Tie bays',
};
const H = 2.2, STEP = 1;

const src = fs.readFileSync(path.join(site, 'assets', 'stable_data.js'), 'utf8');
const b64 = src.slice(src.indexOf('"') + 1, src.lastIndexOf('"'));
const bin = Buffer.from(b64, 'base64');
await MeshoptDecoder.ready;
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const gltf = await new Promise((res, rej) => loader.parse(bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength), '', res, rej));
gltf.scene.updateMatrixWorld(true);

const floors = [], walls = [];
gltf.scene.traverse(o => {
  if (!o.isMesh) return;
  const name = (o.parent && o.parent !== gltf.scene) ? o.parent.name : o.name;
  // positions are quantized in the file: copy them to floats before moving them into place
  const p = o.geometry.attributes.position, P = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { P[i * 3] = p.getX(i); P[i * 3 + 1] = p.getY(i); P[i * 3 + 2] = p.getZ(i); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setIndex(o.geometry.index ? Array.from({ length: o.geometry.index.count }, (_, i) => o.geometry.index.getX(i)) : [...Array(p.count).keys()]);
  g.applyMatrix4(o.matrixWorld);
  if (ROOMS[name]) { g.computeBoundsTree(); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); m.name = name; floors.push(m); }
  else if (/^Walls_/.test(name)) walls.push(g);
});
const wall = new MeshBVH(mergeGeometries(walls, false));
const rc = new THREE.Raycaster(); rc.firstHitOnly = true;
const zoneAt = (x, z) => { rc.set(new THREE.Vector3(x, 0.6, z), new THREE.Vector3(0, -1, 0)); rc.far = 1.2; const h = rc.intersectObjects(floors, false)[0]; return h ? h.object.name : null; };

const box = new THREE.Box3(); floors.forEach(f => { f.geometry.computeBoundingBox(); box.union(f.geometry.boundingBox); });
const spots = new Map(), ray = new THREE.Ray();
for (let x = Math.floor(box.min.x); x <= box.max.x; x += STEP / 2) for (let z = Math.floor(box.min.z); z <= box.max.z; z += STEP / 2) {
  const zone = zoneAt(x, z); if (!zone) continue;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    ray.origin.set(x, H, z); ray.direction.set(dx, 0, dz);
    const h = wall.raycastFirst(ray, THREE.DoubleSide); if (!h || h.distance > 0.8) continue;
    const px = h.point.x - dx * 0.16, pz = h.point.z - dz * 0.16;
    if (zoneAt(px, pz) !== zone) continue;
    // also keep the box clear of door openings: wall above and below the spot
    let solid = true;
    for (const dy of [-0.9, 0.5]) { ray.origin.set(x, H + dy, z); const k = wall.raycastFirst(ray, THREE.DoubleSide); if (!k || Math.abs(k.distance - h.distance) > 0.1) solid = false; }
    if (!solid) continue;
    const key = `${Math.round(px / STEP)}|${Math.round(pz / STEP)}|${dx}|${dz}`;
    if (!spots.has(key)) spots.set(key, [+px.toFixed(2), +pz.toFixed(2), Math.round(Math.atan2(dz, -dx) * 180 / Math.PI), ROOMS[zone]]);
  }
}
const list = [...spots.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const per = {}; list.forEach(s => per[s[3]] = (per[s[3]] || 0) + 1);
console.log(list.length, 'switch spots', per);
fs.writeFileSync(path.join(site, 'source', 'switch_spots.js'),
  `// Wall spots where a network switch can be fixed (made by tools/switch_spots.mjs, npm run spots):\n` +
  `// [east-west x, north-south z, facing yaw in degrees, room]. Walls at ${H} m in aisles, passages, tack rooms, stores and service rooms;\n` +
  `// never in a horse box, a wash bay or living quarters.\n` +
  `export const SWITCH_SPOTS = ${JSON.stringify(list)};\n`);
