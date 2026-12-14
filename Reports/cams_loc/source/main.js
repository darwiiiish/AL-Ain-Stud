// Al Ain Stud — CCTV camera location planner
// Three.js viewer: walk-through, live camera feeds, click-to-place cameras, minimap, report export.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { MeshBVH, acceleratedRaycast, computeBoundsTree, disposeBoundsTree } from 'three-mesh-bvh';
import { DEFAULT_AREA, PLAN_COVERAGE, PLAN_AREA, PLAN_BOXES } from './plan.js';
import { PHASES, PHASE_AREA, phaseOf } from './phases.js';
import { SWITCH_SPOTS } from './switch_spots.js';

THREE.Mesh.prototype.raycast = acceleratedRaycast;
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const STORE_KEY = 'hcs_alain_stud_cams_v5';
const LAYER_ROOF = 1, LAYER_GIZMO = 3, LAYER_AVATAR = 4;

// ------------------------------------------------------------------ renderer / scene
const canvas = $('#gl');
// 3D needs WebGL 2. Without it (no graphics card, or the browser blocked it) the page runs as a 2D plan.
let renderer = null, glWhy = '';
canvas.addEventListener('webglcontextcreationerror', e => { glWhy = e.statusMessage || glWhy; }, { once: true });
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'default' });
  if (!renderer.capabilities.isWebGL2) { renderer.dispose(); renderer = null; glWhy = glWhy || 'WebGL 2 is not supported'; }
} catch (e) { renderer = null; glWhy = glWhy || e.message || ''; }
const PLAN_ONLY = !renderer;
// software rendering (no GPU): keep the pixel count and effects low
const SOFT = !!renderer && !/[?&]hq/.test(location.search) && (() => {   // ?hq forces full quality (used to prepare pictures)
  const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
  const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  return /SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(String(name));
})();
const BASE_PR = SOFT ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.25);
const FEED_W = SOFT ? 320 : 480;      // camera screen resolution cap (px)
if (renderer) {
  renderer.setPixelRatio(BASE_PR);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.shadowMap.enabled = !SOFT;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.autoClear = false;
  // never reload in a loop: repeated resets make the browser block 3D for the page
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    $('#hint').textContent = 'The browser stopped the 3D graphics. Reload the page to continue.'; $('#hint').hidden = false;
  });
}

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8dde0, 80, 600);

const PANEL_BG = new THREE.Color(0x161311);

// sky + environment
const skyAddon = new Sky();
skyAddon.scale.setScalar(4000);
const sun = new THREE.Vector3();
{
  const u = skyAddon.material.uniforms;
  u.turbidity.value = 4; u.rayleigh.value = 1.8; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8;
  sun.setFromSphericalCoords(1, (90 - 48) * DEG, 215 * DEG);
  u.sunPosition.value.copy(sun);
}
// visible sky: gradient dome whose horizon matches the fog, so the ground never shows an edge
const HORIZON = new THREE.Color(0xd8dde0), ZENITH = new THREE.Color(0x5f93c9);
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { h: { value: HORIZON }, z: { value: ZENITH }, sunDir: { value: sun.clone().normalize() } },
  vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }',
  fragmentShader: `uniform vec3 h; uniform vec3 z; uniform vec3 sunDir; varying vec3 vD;
    void main(){ float t = clamp(vD.y, 0., 1.); vec3 c = mix(h, z, pow(t, 0.55));
      float s = max(dot(normalize(vD), sunDir), 0.); c += vec3(1.,.93,.8) * (pow(s, 600.) * 2.0 + pow(s, 12.) * 0.12);
      gl_FragColor = vec4(c, 1.); }`,
}));
skyDome.renderOrder = -10; skyDome.frustumCulled = false; skyDome.layers.enableAll();
scene.add(skyDome);
const sky = skyDome;
const groundFar = new THREE.Mesh(new THREE.CircleGeometry(2500, 48), new THREE.MeshStandardMaterial({ color: 0xc4a473, roughness: 1 }));
groundFar.rotation.x = -Math.PI / 2; groundFar.position.y = -0.05; groundFar.receiveShadow = false; groundFar.layers.enableAll();
scene.add(groundFar);

const hemi = new THREE.HemisphereLight(0xfff4e4, 0x9c8462, 1.1);
scene.add(hemi);
const sunLight = new THREE.DirectionalLight(0xfff0d8, 2.6);
sunLight.position.copy(sun).multiplyScalar(120);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
Object.assign(sunLight.shadow.camera, { left: -70, right: 70, top: 45, bottom: -45, near: 1, far: 320 });
sunLight.shadow.bias = -0.0004; sunLight.shadow.radius = 2.5;
sunLight.shadow.normalBias = 0.035;
sunLight.shadow.camera.layers.enable(LAYER_ROOF);
scene.add(sunLight);
scene.add(sunLight.target);

if (renderer && !SOFT) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const s2 = new Sky(); s2.scale.setScalar(1000);
  Object.assign(s2.material.uniforms.turbidity, { value: 6 });
  s2.material.uniforms.sunPosition.value.copy(sun);
  envScene.add(s2);
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;
  scene.environmentIntensity = 0.14;
}

// ------------------------------------------------------------------ procedural textures
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function valueNoise(size, cells, seed) {
  const r = rng(seed), g = new Float32Array((cells + 1) * (cells + 1));
  for (let i = 0; i < g.length; i++) g[i] = r();
  for (let i = 0; i <= cells; i++) { g[i * (cells + 1) + cells] = g[i * (cells + 1)]; g[cells * (cells + 1) + i] = g[i]; }
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = x / size * cells, fy = y / size * cells, ix = fx | 0, iy = fy | 0;
    let tx = fx - ix, ty = fy - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const a = g[iy * (cells + 1) + ix], b = g[iy * (cells + 1) + ix + 1], c = g[(iy + 1) * (cells + 1) + ix], d = g[(iy + 1) * (cells + 1) + ix + 1];
    out[y * size + x] = a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  }
  return out;
}
function fbm(size, base, oct, seed) {
  const out = new Float32Array(size * size); let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) { const n = valueNoise(size, base << o, seed + o * 17); for (let i = 0; i < out.length; i++) out[i] += n[i] * amp; tot += amp; amp *= 0.5; }
  for (let i = 0; i < out.length; i++) out[i] /= tot; return out;
}
function makeTex(name, size, painter, repeatWrap = true) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'); const img = ctx.createImageData(size, size);
  painter(img.data, size, ctx);
  ctx.putImageData(img, 0, 0);
  if (painter.post) painter.post(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeatWrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.name = name; return t;
}
const put = (d, i, v) => { v = clamp(v, 0, 255); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; };
const TEX = {};
function buildTextures() {
  const S = 256;
  TEX.plaster = makeTex('plaster', S, (d, s) => { const n = fbm(s, 6, 5, 3), r = rng(3); for (let i = 0; i < s * s; i++) put(d, i, 228 + (n[i] - 0.5) * 34 + (r() - 0.5) * 10); });
  TEX.concrete = makeTex('concrete', S, (d, s) => { const n = fbm(s, 5, 5, 9), r = rng(5); for (let i = 0; i < s * s; i++) put(d, i, 215 + (n[i] - 0.5) * 50 + (r() - 0.5) * 18); });
  TEX.sand = makeTex('sand', S, (d, s) => { const n = fbm(s, 3, 6, 21), r = rng(7); for (let i = 0; i < s * s; i++) put(d, i, 205 + (n[i] - 0.5) * 90 + (r() - 0.5) * 40); });
  TEX.shavings = makeTex('shavings', S, (d, s) => { const n = fbm(s, 16, 3, 33), r = rng(11); for (let i = 0; i < s * s; i++) put(d, i, 200 + (n[i] - 0.5) * 110 + (r() - 0.5) * 50); });
  TEX.tile = makeTex('tile', S, (d, s) => { const n = fbm(s, 4, 3, 41); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const i = y * s + x; const g = (x % (s / 2) < 2 || y % (s / 2) < 2) ? 150 : 228 + (n[i] - 0.5) * 30; put(d, i, g); } });
  TEX.pavers = makeTex('pavers', S, (d, s) => { const n = fbm(s, 6, 3, 51); const bw = s / 4, bh = s / 8; for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const row = (y / bh) | 0; const xo = (x + (row % 2) * bw / 2) % bw; const g = (xo < 3 || y % bh < 3) ? 120 : 205 + (n[y * s + x] - 0.5) * 60; put(d, y * s + x, g); } });
  TEX.wood = makeTex('wood', S, (d, s) => { const n = fbm(s, 8, 4, 61); const pw = s / 6; for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const i = y * s + x; const p = (x / pw) | 0; const grain = Math.sin((y / s) * 60 + n[i] * 12 + p * 3.1) * 0.5 + 0.5; let g = 175 + grain * 55 + (n[i] - 0.5) * 40 + ((p * 37) % 23) - 11; if (x % pw < 2) g = 90; put(d, i, g); } });
  TEX.boards = makeTex('boards', S, (d, s) => { const n = fbm(s, 8, 4, 71); const pw = s / 8; for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const i = y * s + x; let g = 185 + Math.sin(y / s * 40 + n[i] * 10) * 25 + (((x / pw) | 0) * 29 % 30) - 15; if (x % pw < 2) g = 95; put(d, i, g); } });
  TEX.seam = makeTex('seam', S, (d, s) => { const n = fbm(s, 4, 3, 81); const pw = s / 8; for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const i = y * s + x; const xm = x % pw; let g = 210 + (n[i] - 0.5) * 30; if (xm < 3) g = 150; else if (xm < 5) g = 245; put(d, i, g); } });
  TEX.marble = makeTex('marble', S, (d, s) => { const n = fbm(s, 3, 6, 91); for (let i = 0; i < s * s; i++) { const v = Math.abs(Math.sin(n[i] * 22)); put(d, i, 238 - Math.pow(1 - v, 8) * 70); } });
  TEX.bark = makeTex('bark', S, (d, s) => { const n = fbm(s, 6, 4, 101); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const i = y * s + x; put(d, i, 170 + Math.sin(y / s * 50 + n[i] * 4) * 45 + (n[i] - 0.5) * 50); } });
  TEX.stone = makeTex('stone', S, (d, s) => { const n = fbm(s, 5, 5, 111), r = rng(13); for (let i = 0; i < s * s; i++) put(d, i, 200 + (n[i] - 0.5) * 100 + (r() - 0.5) * 30); });
}

// material table: color, roughness, metalness, texture, metres per repeat
const MATDEF = {
  Plaster_Cream: { c: 0xd2c0a0, r: 0.92, t: 'plaster', m: 2.5 },
  Boundary_Wall_Stone: { c: 0xd3b893, r: 0.95, t: 'stone', m: 2.5 },
  Concrete_Aisle: { c: 0x9b968c, r: 0.85, t: 'concrete', m: 2.5 },
  Floor_Tile_Light: { c: 0xcfc9be, r: 0.4, t: 'tile', m: 1.2 },
  Wash_Bay_Tile: { c: 0x7d9198, r: 0.25, t: 'tile', m: 0.8 },
  Arena_Sand: { c: 0xd4b688, r: 1, t: 'sand', m: 3 },
  Desert: { c: 0xc9a979, r: 1, t: 'sand', m: 18 },
  Site_Compacted_Sand: { c: 0xbf9f72, r: 1, t: 'sand', m: 6 },
  Steel_Black_Powdercoat: { c: 0x1a1b1f, r: 0.5, mt: 0.35 },
  Steel_Post: { c: 0x2a2b2e, r: 0.4, mt: 0.6 },
  Wood_Teak: { c: 0x7a4824, r: 0.55, t: 'wood', m: 1.2 },
  Ceiling_Timber_Boards: { c: 0x6e4a2c, r: 0.8, t: 'boards', m: 2.4 },
  Flat_Roof_Membrane: { c: 0xbdb8ae, r: 0.9, t: 'concrete', m: 3 },
  Roof_Standing_Seam_Terracotta: { c: 0x9a4426, r: 0.45, mt: 0.3, t: 'seam', m: 4, seam: true },
  Marble_Majlis: { c: 0xf2eee6, r: 0.2, t: 'marble', m: 3 },
  Bedding_Shavings: { c: 0xead39a, r: 1, t: 'shavings', m: 1.5 },
  Asphalt: { c: 0x3a3a3d, r: 0.9, t: 'concrete', m: 2 },
  Interlock_Paving: { c: 0xa29b90, r: 0.85, t: 'pavers', m: 0.8 },
  Steel_Galvanised: { c: 0xb4b8be, r: 0.35, mt: 0.85 },
  Brass_Plaque: { c: 0xd6a64c, r: 0.3, mt: 0.9 },
  Glass: { c: 0x9fc3d2, r: 0.05, mt: 0.1, op: 0.35 },
  Paint_White: { c: 0xe4e4de, r: 0.5 },
  Lamp_Emissive: { c: 0xfff3dc, r: 0.4, e: 0xfff3dc, ei: 2.2 },
  Label_White: { c: 0xffffff, r: 0.6 },
  Palm_Trunk: { c: 0x7a5e3e, r: 0.95, t: 'bark', m: 1.5 },
  Palm_Frond: { c: 0x47782b, r: 0.7, ds: true },
  Horse_Bay: { c: 0x5a2c12, r: 0.5 }, Horse_Chestnut: { c: 0x8a4219, r: 0.5 },
  Horse_Grey: { c: 0xcfcbc4, r: 0.55 }, Horse_Black: { c: 0x18130f, r: 0.45 },
};
const matCache = {};
function getMat(name) {
  if (matCache[name]) return matCache[name];
  const d = MATDEF[name] || { c: 0xcccccc, r: 0.8 };
  const m = new THREE.MeshStandardMaterial({ color: d.c, roughness: d.r, metalness: d.mt || 0 });
  if (d.t) m.map = TEX[d.t];
  if (d.e) { m.emissive = new THREE.Color(d.e); m.emissiveIntensity = d.ei; }
  if (d.op) { m.transparent = true; m.opacity = d.op; m.depthWrite = false; }
  if (d.ds) m.side = THREE.DoubleSide;
  m.name = name; matCache[name] = m; return m;
}

// geometry helpers
function toFloatGeometry(src) {
  const g = new THREE.BufferGeometry();
  const p = src.attributes.position, n = src.attributes.normal;
  const P = new Float32Array(p.count * 3), N = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    P[i * 3] = p.getX(i); P[i * 3 + 1] = p.getY(i); P[i * 3 + 2] = p.getZ(i);
    if (n) { N[i * 3] = n.getX(i); N[i * 3 + 1] = n.getY(i); N[i * 3 + 2] = n.getZ(i); }
  }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  if (src.index) { const I = new Uint32Array(src.index.count); for (let i = 0; i < I.length; i++) I[i] = src.index.getX(i); g.setIndex(new THREE.BufferAttribute(I, 1)); }
  else { const I = new Uint32Array(p.count); for (let i = 0; i < I.length; i++) I[i] = i; g.setIndex(new THREE.BufferAttribute(I, 1)); }
  if (!n) g.computeVertexNormals();
  return g;
}
function boxUV(g, metres, seam) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2), k = 1 / metres;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (seam) { if (ax > az) { u = z; v = x; } else { u = x; v = z; } }
    else if (ay >= ax && ay >= az) { u = x; v = z; }
    else if (ax >= az) { u = z; v = y; } else { u = x; v = y; }
    uv[i * 2] = u * k; uv[i * 2 + 1] = v * k;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// ------------------------------------------------------------------ app state
const state = {
  mode: 'walk',              // walk | fly | overview | through
  placing: null,             // null | {kind:'new'} | {kind:'move', cam} | {kind:'aim', cam}
  selected: null,
  showCoverage: false,
  showCables: false,
  showRoofs: true,
  mountHeight: 2.8,
  walkFov: 65,
  cams: [],
  nextId: 1,
};
const player = { pos: new THREE.Vector3(12.5, 0, 5.2), yaw: 38 * DEG, pitch: -3 * DEG, vel: new THREE.Vector3(), eye: 1.65, flyY: 1.65 };
const orbit = { target: new THREE.Vector3(0, 0, 0), radius: 95, theta: -30 * DEG, phi: 52 * DEG };
let tween = null;          // camera transition
const keys = new Set();

const mainCam = new THREE.PerspectiveCamera(65, 1, 0.05, 900);
mainCam.layers.enable(LAYER_ROOF); mainCam.layers.enable(LAYER_GIZMO);
scene.add(mainCam);

let collider = null, staticMeshes = [], roofMeshes = [], palmCircles = [];
const gizmoRoot = new THREE.Group(); scene.add(gizmoRoot);
// every camera as a dot of fixed screen size (the real camera models are 10-30 cm and vanish from a distance);
// from above the dots show through roofs, while walking walls hide them
function dotTexture(fill) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fillStyle = fill; g.fill(); g.lineWidth = 8; g.strokeStyle = '#161311'; g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const dotMat = (size, fill) => new THREE.PointsMaterial({ size, sizeAttenuation: false, map: dotTexture(fill), transparent: true, alphaTest: 0.35, depthWrite: false, toneMapped: false, fog: false });
const camDots = new THREE.Points(new THREE.BufferGeometry(), dotMat(11, '#ecbf84'));
const selDot = new THREE.Points(new THREE.BufferGeometry(), dotMat(18, '#2ecc71'));
for (const d of [camDots, selDot]) { d.layers.set(LAYER_GIZMO); d.frustumCulled = false; d.renderOrder = 6; scene.add(d); }
let dotsDirty = true;
// the rollout phase we are in now (0 = all six): only the cameras live by then show, in the 3D view, the list and the coverage.
// 'New this phase' narrows the list to the cameras that go live in this phase.
const PHASE_KEY = 'hcs_alain_stud_phase_v1';
let phaseSel = (() => { try { const raw = localStorage.getItem(PHASE_KEY), v = raw === null ? 1 : +raw; return v >= 0 && v <= PHASES.length ? v : 1; } catch (e) { return 1; } })();
let phaseNewOnly = false;
const inPhase = c => !phaseSel || !phaseOf(c) || phaseOf(c) <= phaseSel;
// the cameras live in the current phase: the network (switches, ports, cable) is worked out for these only
const liveCams = () => state.cams.filter(inPhase);
function updateDots() {
  dotsDirty = false;
  const others = state.cams.filter(c => c !== state.selected && inPhase(c));
  camDots.geometry.setAttribute('position', new THREE.Float32BufferAttribute(others.flatMap(c => [c.pos.x, c.pos.y, c.pos.z]), 3));
  selDot.geometry.setAttribute('position', new THREE.Float32BufferAttribute(state.selected && inPhase(state.selected) ? state.selected.pos.toArray() : [], 3));
  const above = state.mode === 'overview';
  for (const d of [camDots, selDot]) { d.material.depthTest = !above; d.material.needsUpdate = true; }
  selDot.material.depthTest = false;      // the selected camera always shows
  if (typeof cableLines !== 'undefined') { cableLines.material.depthTest = !above; cableLines.renderOrder = above ? 5 : 0; }   // from above, cables show through the roofs
}

// ------------------------------------------------------------------ load model
async function loadModel() {
  setLoad(8, 'Decoding model…');
  const b64 = window.STABLE_GLB_B64;
  const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  await MeshoptDecoder.ready;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  setLoad(25, 'Parsing geometry…');
  const gltf = await new Promise((res, rej) => loader.parse(bin.buffer, '', res, rej));
  setLoad(45, 'Building materials…');
  buildTextures();
  gltf.scene.updateMatrixWorld(true);
  const groups = new Map(); const colGeoms = [];
  const COLLIDE = /^(Walls_|Doors_|Lintels_|Windows_|Arena_Fence|Lunging_Ring_Wall|Lunging_Ring_CenterPost|Horse_|Stall_Feeders|Stall_HayRacks|FlatRoof_.*_Parapet|Roof_.*_GableWalls)/;
  const meshes = [];
  gltf.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const nodeName = (o.parent && o.parent !== gltf.scene) ? o.parent.name : o.name;
    const matName = (o.material && o.material.name) || 'Default';
    const g = toFloatGeometry(o.geometry); g.applyMatrix4(o.matrixWorld);
    if (/^Palm_/.test(nodeName) && matName === 'Palm_Trunk') {
      g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()); palmCircles.push([c.x, c.z, 0.45]);
    }
    const isRoof = /^(Roof_|FlatRoof_)/.test(nodeName);
    const key = matName + (isRoof ? '|roof' : '');
    if (!groups.has(key)) groups.set(key, { mat: matName, roof: isRoof, geoms: [] });
    groups.get(key).geoms.push(g);
    if (COLLIDE.test(nodeName)) { const cg = new THREE.BufferGeometry(); cg.setAttribute('position', g.attributes.position); cg.setIndex(g.index); colGeoms.push(cg); }
  }
  setLoad(65, 'Merging & lighting…');
  for (const [key, grp] of groups) {
    const merged = mergeGeometries(grp.geoms, false);
    const d = MATDEF[grp.mat] || {};
    if (d.t) boxUV(merged, d.m || 2, d.seam);
    merged.computeBoundsTree();
    const mesh = new THREE.Mesh(merged, getMat(grp.mat));
    mesh.name = key;
    const big = /Desert|Site_Compacted/.test(grp.mat);
    mesh.receiveShadow = true;
    mesh.castShadow = !big && grp.mat !== 'Glass' && grp.mat !== 'Lamp_Emissive';
    if (grp.roof) { mesh.layers.set(LAYER_ROOF); roofMeshes.push(mesh); }
    scene.add(mesh); staticMeshes.push(mesh);
  }
  // one endless textured ground instead of the finite desert plane (no horizon edge / z-fighting)
  const desert = staticMeshes.find(m => m.material.name === 'Desert');
  if (desert) { scene.remove(desert); staticMeshes = staticMeshes.filter(m => m !== desert); }
  const gt = TEX.sand.clone(); gt.needsUpdate = true; gt.repeat.set(5000 / 18, 5000 / 18);
  groundFar.material = new THREE.MeshStandardMaterial({ color: MATDEF.Desert.c, roughness: 1, map: gt });
  groundFar.receiveShadow = true; groundFar.position.y = -0.02; staticMeshes.push(groundFar);
  // collider
  const cg = mergeGeometries(colGeoms.map(g => g.index ? g : g), false);
  collider = new MeshBVH(cg);
  setLoad(80, 'Preparing minimap…');
  renderer.shadowMap.needsUpdate = true;
}


// ------------------------------------------------------------------ you (visible on the camera feeds)
const avatar = (() => {
  const g = new THREE.Group();
  const mat = (c, r = 0.85) => new THREE.MeshBasicMaterial({ color: c });
  const part = (geo, c, x, y, z, parent = g) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); parent.add(m); return m; };
  const limb = (w, h, c, x, y, z) => { const piv = new THREE.Group(); piv.position.set(x, y, z); g.add(piv); part(new THREE.BoxGeometry(w, h, w), c, 0, -h / 2, 0, piv); return piv; };
  const legL = limb(0.15, 0.82, 0x2a2622, -0.11, 0.86, 0), legR = limb(0.15, 0.82, 0x2a2622, 0.11, 0.86, 0);
  part(new THREE.BoxGeometry(0.46, 0.6, 0.24), 0xb3402f, 0, 1.18, 0);                 // shirt (HCS rose red)
  const armL = limb(0.11, 0.58, 0xb3402f, -0.3, 1.46, 0), armR = limb(0.11, 0.58, 0xb3402f, 0.3, 1.46, 0);
  part(new THREE.SphereGeometry(0.115, 16, 12), 0xdcae86, 0, 1.64, 0);                // head
  part(new THREE.SphereGeometry(0.12, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xecbf84, 0, 1.665, 0); // cap
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; g.add(blob);
  g.traverse(o => o.layers.set(LAYER_AVATAR));
  g.userData = { legL, legR, armL, armR, phase: 0 };
  scene.add(g); return g;
})();
function updateAvatar(dt) {
  const u = avatar.userData, sp = Math.hypot(player.vel.x, player.vel.z);
  avatar.position.set(player.pos.x, state.mode === 'fly' ? Math.max(0, player.flyY - player.eye) : 0, player.pos.z);
  if (sp > 0.15) avatar.rotation.y = Math.atan2(player.vel.x, player.vel.z);
  else avatar.rotation.y = Math.atan2(Math.cos(player.yaw), -Math.sin(player.yaw));
  u.phase += sp * dt * 2.6;
  const s = Math.sin(u.phase) * Math.min(1, sp / 2.2) * 0.75;
  u.legL.rotation.x = s; u.legR.rotation.x = -s; u.armL.rotation.x = -s * 0.8; u.armR.rotation.x = s * 0.8;
  // your own camera never shows you in walk/fly; the aerial view and camera views do
  if (state.mode === 'walk' || state.mode === 'fly') mainCam.layers.disable(LAYER_AVATAR); else mainCam.layers.enable(LAYER_AVATAR);
}

// ------------------------------------------------------------------ collisions
const capR = 0.3, tSeg = new THREE.Line3(), tBox = new THREE.Box3(), triPt = new THREE.Vector3(), capPt = new THREE.Vector3();
function resolveCollision(pos) {
  if (!collider) return;
  for (let iter = 0; iter < 3; iter++) {
    tSeg.start.set(pos.x, 0.3, pos.z); tSeg.end.set(pos.x, 1.55, pos.z);
    tBox.makeEmpty(); tBox.expandByPoint(tSeg.start); tBox.expandByPoint(tSeg.end);
    tBox.min.addScalar(-capR); tBox.max.addScalar(capR);
    let hit = false;
    collider.shapecast({
      intersectsBounds: b => b.intersectsBox(tBox),
      intersectsTriangle: tri => {
        const dist = tri.closestPointToSegment(tSeg, triPt, capPt);
        if (dist < capR) {
          const dir = capPt.sub(triPt); dir.y = 0;
          if (dir.lengthSq() < 1e-8) return;
          dir.normalize(); const depth = capR - dist;
          tSeg.start.addScaledVector(dir, depth); tSeg.end.addScaledVector(dir, depth); hit = true;
        }
      },
    });
    pos.x = tSeg.start.x; pos.z = tSeg.start.z;
    for (const [cx, cz, r] of palmCircles) {
      const dx = pos.x - cx, dz = pos.z - cz, d = Math.hypot(dx, dz), R = r + capR;
      if (d < R && d > 1e-4) { pos.x = cx + dx / d * R; pos.z = cz + dz / d * R; hit = true; }
    }
    if (!hit) break;
  }
}

// ------------------------------------------------------------------ CCTV cameras
const FEED_ASPECT = 16 / 9;
const SENSOR_W = 5.37; // 1/2.7" sensor width in mm
const lensMM = hfov => (SENSOR_W / 2) / Math.tan(hfov * DEG / 2);
const camMats = {
  body: new THREE.MeshStandardMaterial({ color: 0xf2f3f5, roughness: 0.35, metalness: 0.1 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.15, metalness: 0.4 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x1a222b, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 }),
  pole: new THREE.MeshStandardMaterial({ color: 0x6b6f75, roughness: 0.4, metalness: 0.7 }),
  ghost: new THREE.MeshBasicMaterial({ color: 0xecbf84, transparent: true, opacity: 0.55, depthTest: false }),
};
function buildCamModel(type, ghost = false) {
  const g = new THREE.Group(); const head = new THREE.Group(); g.add(head); g.userData.head = head;
  const M = k => ghost ? camMats.ghost : camMats[k];
  if (type === 'dome') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 28), M('body')); base.position.y = 0.0; g.add(base);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.095, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M('glass')); dome.position.y = -0.02; g.add(dome);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.05, 16), M('dark')); lens.rotation.x = Math.PI / 2; lens.position.z = -0.03; head.add(lens);
    head.position.y = -0.05; g.userData.domeBase = true;
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.095, 0.27), M('body')); body.position.z = -0.03; head.add(body);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.3), M('body')); hood.position.set(0, 0.055, -0.05); head.add(hood);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 20), M('dark')); lens.rotation.x = Math.PI / 2; lens.position.z = -0.17; head.add(lens);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 10), M('body')); arm.rotation.x = Math.PI / 2; arm.position.set(0, 0, 0.16); g.add(arm);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16), M('body')); plate.rotation.x = Math.PI / 2; plate.position.z = 0.24; g.add(plate);
  }
  g.traverse(o => { o.layers.set(LAYER_GIZMO); if (o.isMesh) { o.castShadow = false; o.renderOrder = ghost ? 999 : 0; } });
  return g;
}
function dirFrom(yaw, tilt) { return new THREE.Vector3(Math.cos(tilt) * Math.cos(yaw), -Math.sin(tilt), -Math.cos(tilt) * Math.sin(yaw)); }
const vfovFromH = (h, aspect) => 2 * Math.atan(Math.tan(h * DEG / 2) / aspect) / DEG;

class CCTV {
  constructor(o) {
    this.id = o.id ?? state.nextId++;
    state.nextId = Math.max(state.nextId, this.id + 1);
    this.name = o.name || `Camera ${String(this.id).padStart(2, '0')}`;
    this.box = !!o.box;            // indoor camera inside a horse box
    this.type = o.type || 'bullet';
    this.mount = o.mount || 'wall';
    this.pos = new THREE.Vector3().fromArray(o.pos);
    this.yaw = o.yaw ?? 0; this.tilt = o.tilt ?? 20; this.hfov = o.hfov ?? 90; this.range = o.range ?? 18;
    this.cam = new THREE.PerspectiveCamera(vfovFromH(this.hfov, FEED_ASPECT), FEED_ASPECT, 0.08, 400);
    this.cam.layers.enable(LAYER_ROOF); this.cam.layers.enable(LAYER_AVATAR);
    this.dirty = 2;
    this.group = new THREE.Group(); gizmoRoot.add(this.group);
    this.buildVisual();
    this.frustum = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xecbf84, transparent: true, opacity: 0.9, depthTest: true }));
    this.frustum.layers.set(LAYER_GIZMO); this.frustum.frustumCulled = false; scene.add(this.frustum);
    this.label = document.createElement('div'); this.label.className = 'cam-label'; $('#labels').appendChild(this.label);
    this.label.addEventListener('click', e => { e.stopPropagation(); selectCam(this, true); });
    this.update();
  }
  buildVisual() {
    if (this.model) this.group.remove(this.model);
    if (this.pole) { this.group.remove(this.pole); this.pole = null; }
    this.model = buildCamModel(this.type); this.group.add(this.model);
    if (this.mount === 'pole') {
      const h = this.pos.y;
      this.pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, h, 12), camMats.pole);
      this.pole.position.set(0, -h / 2 - 0.12, 0); this.pole.layers.set(LAYER_GIZMO); this.group.add(this.pole);
    }
  }
  update() {
    const d = dirFrom(this.yaw * DEG, this.tilt * DEG);
    this.cam.position.copy(this.pos).addScaledVector(d, 0.2);
    this.cam.up.set(0, 1, 0); this.cam.lookAt(this.cam.position.clone().add(d));
    this.cam.fov = vfovFromH(this.hfov, FEED_ASPECT); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    this.group.position.copy(this.pos);
    if (this.type === 'dome') {
      this.model.rotation.set(0, 0, 0);
      this.model.userData.head.quaternion.copy(this.cam.quaternion);
    } else {
      // body follows pan/tilt; mounting plate points back toward the wall
      this.model.quaternion.copy(this.cam.quaternion);
    }
    if (this.pole) { this.pole.geometry.dispose(); const h = this.pos.y; this.pole.geometry = new THREE.CylinderGeometry(0.05, 0.07, h, 12); this.pole.position.set(0, -h / 2 - 0.05, 0); }
    // frustum lines
    const L = this.range, hh = Math.tan(this.hfov * DEG / 2) * L, vv = Math.tan(this.cam.fov * DEG / 2) * L;
    const o = new THREE.Vector3(0, 0, 0), c = [[-hh, -vv], [hh, -vv], [hh, vv], [-hh, vv]].map(([x, y]) => new THREE.Vector3(x, y, -L));
    const pts = [];
    c.forEach(v => pts.push(o, v));
    for (let i = 0; i < 4; i++) pts.push(c[i], c[(i + 1) % 4]);
    const arr = pts.map(p => p.clone().applyMatrix4(this.cam.matrixWorld));
    this.frustum.geometry.setFromPoints(arr);
    this.frustum.geometry.computeBoundingSphere();
    this.syncVisibility();
    this.label.textContent = this.name;
    this.dirty = 2;
    if (this.card) refreshCard(this);
    rackDirty = true; coverDirty = true; dotsDirty = true; invalidate();
    if (PLAN_ONLY && this.card && state.selected === this) showStill(this);
    if (this.card && !this.box) updateAreaInfo();   // an edited area camera makes it your own layout
  }
  syncVisibility() {
    const sel = state.selected === this;
    this.frustum.visible = sel && !state.showCoverage;
    coverDirty = true; dotsDirty = true;
    this.frustum.material.opacity = sel ? 0.95 : 0.4;
    this.frustum.material.color.set(sel ? 0xecbf84 : 0xffddb4);
    this.label.classList.toggle('sel', sel);
    this.card?.classList.toggle('sel', sel);
    invalidate();
  }
  dispose() {
    gizmoRoot.remove(this.group); scene.remove(this.frustum); this.frustum.geometry.dispose();
    this.label.remove(); this.card?.remove();
  }
  toJSON() { return { id: this.id, name: this.name, ...(this.box ? { box: true } : {}), type: this.type, mount: this.mount, pos: this.pos.toArray().map(v => +v.toFixed(3)), yaw: +this.yaw.toFixed(2), tilt: +this.tilt.toFixed(2), hfov: +this.hfov.toFixed(1), range: this.range }; }
  bearing() { return ((90 - this.yaw) % 360 + 360) % 360; }
}


// ------------------------------------------------------------------ network: rack (core switch + server) and PoE switches
// As installed: one rack holding the core switch and the server, and PoE switches on walls around the site.
// Every camera is cabled (Cat6) to a PoE switch; every switch has one uplink to the core switch in the rack.
// Rooms that suit the rack (indoor, dry, lockable): floor rectangles from the site model, x/z in metres.
const RACK_ROOMS = [
  { name: 'Electrical room', x0: -13.2, x1: -11.0, z0: 16.7, z1: 23.3 },
  { name: 'Service store', x0: -17.7, x1: -11.0, z0: 14.6, z1: 16.7 },
  { name: 'Block A tack room', x0: -50.7, x1: -46.8, z0: -19.9, z1: -15.9 },
  { name: 'Block A feed store', x0: -23.6, x1: -19.5, z0: -19.9, z1: -15.9 },
  { name: 'Block B tack room', x0: 33.1, x1: 36.9, z0: -19.9, z1: -15.9 },
  { name: 'Block B store', x0: 40.8, x1: 51.1, z0: -19.9, z1: -15.9 },
];
const TRAY_H = 3.0;         // cables run in the roof space / on trays at this height
const RACK_TOP = 1.2;       // cable entry at the top of the rack
const SW_H = 2.2;           // switch cabinets hang on a wall; cable entry at this height
const SW_DEPTH = 0.45;
const SLACK = 3;            // service loops and terminations, per run (m)
const MAX_RUN = 90;         // Ethernet permanent link limit, leaving 10 m for patch leads
const BOX_M = 305;          // Cat6 comes in 305 m boxes
const UNIT = 0.0445;        // 1U
const SW_COLORS = ['#5fa8e8', '#e8875f', '#7cc96b', '#c58be0', '#e8c547', '#4dd0c4', '#f28fb1', '#b9a68c', '#8fa3ff', '#ff9f5a'];
const SPOTS = SWITCH_SPOTS.map(([x, z, yaw, room]) => ({ x, z, yaw, room }));
const rack = { pos: new THREE.Vector3(-12.1, 0, 22.6), yaw: 180, room: 'Electrical room', pinned: false };
const net = { ports: 24, switches: [], sel: -1 };
let rackDirty = true, rackModelKey = '';
const rackGroup = new THREE.Group(); scene.add(rackGroup);
const cableLines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95 }));
cableLines.layers.set(LAYER_GIZMO); cableLines.frustumCulled = false; cableLines.visible = false; scene.add(cableLines);

// cable lengths: up to the tray, along x then z, down into the switch / rack, plus slack
const dropTo = (c, x, z) => Math.abs(c.pos.x - x) + Math.abs(c.pos.z - z) + Math.abs(c.pos.y - TRAY_H) + (TRAY_H - SW_H) + SLACK;
const uplinkTo = (x, z, rx = rack.pos.x, rz = rack.pos.z) => Math.abs(x - rx) + Math.abs(z - rz) + (TRAY_H - SW_H) + (TRAY_H - RACK_TOP) + SLACK;
// no PoE switches: the cameras are cabled straight to the rack (its core switch / server), c.sw = RACK
const RACK = -2;
const direct = () => net.switches.length === 0;
const dropToRack = c => Math.abs(c.pos.x - rack.pos.x) + Math.abs(c.pos.z - rack.pos.z) + Math.abs(c.pos.y - TRAY_H) + (TRAY_H - RACK_TOP) + SLACK;
function cableRun(c) {
  if (direct()) return dropToRack(c);
  const s = net.switches[c.sw]; if (s) return dropTo(c, s.pos.x, s.pos.z);
  return Math.min(...net.switches.map(k => dropTo(c, k.pos.x, k.pos.z)));
}
const swLabel = c => c.sw === RACK ? 'Rack' : swLabel(c);
const swName = j => `SW${j + 1}`;
const swColor = j => SW_COLORS[j % SW_COLORS.length];
// Cameras to switches: each camera to the nearest switch with a free port; the cameras with the most to lose choose first.
function assignCams(cams, list, cap) {
  const k = list.length, load = new Array(k).fill(0), of = new Array(cams.length).fill(-1);
  const rows = cams.map((c, i) => {
    const d = list.map(s => dropTo(c, s.x, s.z));
    let b = Infinity, b2 = Infinity; for (const v of d) { if (v < b) { b2 = b; b = v; } else if (v < b2) b2 = v; }
    return { i, d, r: isFinite(b2) ? b2 - b : 0 };
  }).sort((a, b) => b.r - a.r);
  let over = 0;
  for (const { i, d } of rows) {
    let j = -1; for (let q = 0; q < k; q++) if (load[q] < cap && (j < 0 || d[q] < d[j])) j = q;
    if (j < 0) { over++; continue; }
    load[j]++; of[i] = j;
  }
  return { of, load, over };
}
function makeSwitch(o = {}) {
  const s = { pos: new THREE.Vector3(o.x ?? rack.pos.x, 0, o.z ?? rack.pos.z), yaw: o.yaw ?? 0, room: o.room || 'Custom spot', pinned: !!o.pinned, group: new THREE.Group(), label: document.createElement('div') };
  scene.add(s.group); s.label.className = 'net-label'; $('#labels').appendChild(s.label);
  s.label.addEventListener('click', e => { e.stopPropagation(); selectSwitch(net.switches.indexOf(s)); });
  net.switches.push(s); rackModelKey = ''; rackDirty = true; return s;
}
function removeSwitch() { const s = net.switches.pop(); if (!s) return; scene.remove(s.group); s.label.remove(); if (net.sel >= net.switches.length) net.sel = -1; rackModelKey = ''; rackDirty = true; }
function setSwitch(s, o) { s.pos.set(o.x, 0, o.z); s.yaw = o.yaw ?? s.yaw; s.room = o.room || roomOfSpot(o.x, o.z); rackDirty = true; }
function roomOfSpot(x, z) { let best = null, bd = 3; for (const p of SPOTS) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; best = p; } } return best ? best.room : (roomAt(x, z)?.name || 'Custom spot'); }
const nearestSpot = (x, z, within) => { let best = null, bd = within; for (const p of SPOTS) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; best = p; } } return best; };

const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const inRoom = (r, x, z) => [clamp(x, r.x0 + 0.45, r.x1 - 0.45), clamp(z, r.z0 + 0.45, r.z1 - 0.45)];
function roomAt(x, z) { return RACK_ROOMS.find(r => x >= r.x0 - 0.3 && x <= r.x1 + 0.3 && z >= r.z0 - 0.3 && z <= r.z1 + 0.3); }
// back a cabinet onto the room wall nearest to (x, z)
function againstWall(r, x, z) {
  const e = [{ d: x - r.x0, x: r.x0 + 0.42, z, yaw: 0 }, { d: r.x1 - x, x: r.x1 - 0.42, z, yaw: 180 },
    { d: z - r.z0, x, z: r.z0 + 0.42, yaw: -90 }, { d: r.z1 - z, x, z: r.z1 - 0.42, yaw: 90 }].sort((a, b) => a.d - b.d)[0];
  return { x: e.x, z: e.z, yaw: e.yaw, room: r.name };
}
// The rack in the room with the shortest switch uplinks (per-axis median, clamped into each room).
function bestRackFor(list) {
  if (!list.length) return againstWall(RACK_ROOMS[0], -12.1, 20);
  const mx = median(list.map(s => s.x)), mz = median(list.map(s => s.z));
  let best = null;
  for (const r of RACK_ROOMS) {
    const [x, z] = inRoom(r, mx, mz); let tot = 0;
    for (const s of list) tot += uplinkTo(s.x, s.z, x, z);
    if (!best || tot < best.tot) best = { r, x, z, tot };
  }
  return againstWall(best.r, best.x, best.z);
}
function placeRack(x, z, yaw, room) { rack.pos.set(x, 0, z); rack.yaw = yaw; rack.room = room || roomAt(x, z)?.name || 'Custom spot'; rackDirty = true; }

// Best layout: puts every switch that is not pinned on the wall spot (switch_spots.js) that gives the least cable,
// and the rack (unless pinned) in the room with the shortest uplinks. Cable to minimise: every camera run, plus every
// uplink; runs over 90 m and cameras without a free port weigh extra. Greedy fill, then swap spots while it gets shorter.
function optimizeNet() {
  const cams = liveCams(), cap = net.ports, K = net.switches.length, nC = cams.length;
  if (!K) { if (!rack.pinned) { const b = bestRackFor(cams.map(c => ({ x: c.pos.x, z: c.pos.z }))); placeRack(b.x, b.z, b.yaw, b.room); } net.sel = -1; rackDirty = true; return; }
  const cand = SPOTS.slice(); const slots = net.switches.map(s => s.pinned ? (cand.push({ x: s.pos.x, z: s.pos.z, yaw: s.yaw, room: s.room, pin: true }), cand.length - 1) : -1);
  const N = cand.length, D = new Float32Array(nC * N);
  for (let i = 0; i < nC; i++) for (let p = 0; p < N; p++) { const L = dropTo(cams[i], cand[p].x, cand[p].z); D[i * N + p] = L > MAX_RUN ? L + (L - MAX_RUN) * 4 : L; }
  let rx = rack.pos.x, rz = rack.pos.z;
  const load = new Int32Array(K);
  const score = () => {
    let tot = 0; load.fill(0);
    for (let j = 0; j < K; j++) if (slots[j] >= 0) { const u = uplinkTo(cand[slots[j]].x, cand[slots[j]].z, rx, rz); tot += u > MAX_RUN ? u * 1.5 : u; }
    for (let i = 0; i < nC; i++) {
      let b = 1e9, bj = -1; for (let j = 0; j < K; j++) if (slots[j] >= 0) { const v = D[i * N + slots[j]]; if (v < b) { b = v; bj = j; } }
      if (bj < 0) { tot += 1000; continue; } tot += b; load[bj]++;
    }
    for (let j = 0; j < K; j++) if (load[j] > cap) tot += (load[j] - cap) * 80;
    return tot;
  };
  const apart = (p, j) => slots.every((q, k) => k === j || q < 0 || Math.abs(cand[q].x - cand[p].x) + Math.abs(cand[q].z - cand[p].z) > 4);
  for (let j = 0; j < K; j++) if (slots[j] < 0) {
    let best = -1, bs = Infinity;
    for (let p = 0; p < SPOTS.length; p++) { if (!apart(p, j)) continue; slots[j] = p; const s = score(); if (s < bs) { bs = s; best = p; } }
    slots[j] = best;
  }
  for (let round = 0; round < 3; round++) {
    if (!rack.pinned) { const b = bestRackFor(slots.filter(p => p >= 0).map(p => cand[p])); rx = b.x; rz = b.z; }
    let cur = score(), better = true, pass = 0;
    while (better && pass++ < 8) {
      better = false;
      for (let j = 0; j < K; j++) {
        if (slots[j] < 0 || cand[slots[j]].pin) continue;
        let keep = slots[j];
        for (let p = 0; p < SPOTS.length; p++) { if (p === keep || !apart(p, j)) continue; slots[j] = p; const s = score(); if (s < cur - 0.01) { cur = s; keep = p; better = true; } }
        slots[j] = keep;
      }
    }
  }
  if (!rack.pinned) { const b = bestRackFor(slots.filter(p => p >= 0).map(p => cand[p])); placeRack(b.x, b.z, b.yaw, b.room); }
  // with nothing pinned, number the switches west to east
  let order = slots.map((p, j) => j);
  if (!net.switches.some(s => s.pinned)) order.sort((a, b) => cand[slots[a]].x - cand[slots[b]].x || cand[slots[a]].z - cand[slots[b]].z);
  order.forEach((j, k) => { const p = cand[slots[j]]; if (p && !p.pin) setSwitch(net.switches[k], p); });
  net.sel = -1; rackDirty = true;
}
function setSwitchCount(n, reopt = true) {
  n = clamp(Math.round(n), 0, SW_COLORS.length);
  while (net.switches.length > n) removeSwitch();
  while (net.switches.length < n) makeSwitch();
  if (reopt) optimizeNet();
}

// a canvas-textured front for one rack unit
function unitTexture(label, kind, u) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.max(32, 32 * u); const g = c.getContext('2d');
  g.fillStyle = '#1b1917'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = '#3a342d'; g.fillRect(0, 0, 18, c.height); g.fillRect(c.width - 18, 0, 18, c.height);
  g.fillStyle = '#ecbf84'; g.font = `600 ${Math.min(18, 12 + u * 3)}px Segoe UI, Arial, sans-serif`; g.textBaseline = 'middle';
  g.fillText(label, 30, c.height / 2);
  if (kind === 'switch') {
    for (let i = 0; i < 24; i++) { const x = 210 + i * 11.5; g.fillStyle = '#0c0b0a'; g.fillRect(x, c.height / 2 - 6, 9, 12); g.fillStyle = i % 3 ? '#3fbf6a' : '#e0a33a'; g.fillRect(x + 2, c.height / 2 - 11, 3, 3); }
  } else {
    for (let i = 0; i < 3; i++) { g.fillStyle = i === 0 ? '#3fbf6a' : '#5a5148'; g.beginPath(); g.arc(c.width - 40 - i * 14, c.height / 2, 3.5, 0, 7); g.fill(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function buildCabinet(group, units, D, stripe) {
  const totalU = Math.max(6, Math.ceil((units.reduce((s, x) => s + x.u, 0) + units.length * 0.5 + 2) / 3) * 3);
  group.clear();
  const W = 0.6, H = totalU * UNIT + 0.18;
  const frame = new THREE.MeshStandardMaterial({ color: 0x24211e, roughness: 0.6, metalness: 0.4 });
  const box = (w, h, d, x, y, z, mat) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); b.position.set(x, y, z); b.castShadow = true; group.add(b); return b; };
  box(W, 0.08, D, 0, 0.04, 0, frame); box(W, 0.03, D, 0, H - 0.015, 0, frame);
  box(0.03, H, D, -W / 2 + 0.015, H / 2, 0, frame); box(0.03, H, D, W / 2 - 0.015, H / 2, 0, frame);
  box(W, H, 0.02, 0, H / 2, -D / 2 + 0.01, frame);
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fb4bf, transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.1, depthWrite: false });
  box(W - 0.04, H - 0.12, 0.01, 0, H / 2 + 0.02, D / 2 - 0.005, glass);
  if (stripe) box(W, 0.035, 0.012, 0, H - 0.02, D / 2 + 0.006, new THREE.MeshBasicMaterial({ color: stripe }));
  let y = H - 0.06;
  const body = new THREE.MeshStandardMaterial({ color: 0x1b1917, roughness: 0.5, metalness: 0.3 });
  for (const un of units) {
    const h = un.u * UNIT; y -= h + UNIT * 0.5;
    const face = new THREE.MeshStandardMaterial({ map: unitTexture(un.label, un.kind, un.u), roughness: 0.5, metalness: 0.2 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(W - 0.07, h - 0.004, D - 0.12), [body, body, body, body, face, body]); b.position.set(0, y + h / 2, 0.02); group.add(b);
  }
  group.userData = { totalU, units, depth: D, height: H };
}
const RACK_UNITS = [{ label: 'Core switch', kind: 'switch', u: 1 }, { label: 'Server', kind: 'pc', u: 2 }];
function buildNetModels() {
  buildCabinet(rackGroup, RACK_UNITS, 0.8);
  net.switches.forEach((s, j) => buildCabinet(s.group, [{ label: `${swName(j)} · ${net.ports}-port PoE`, kind: 'switch', u: 1 }], SW_DEPTH, swColor(j)));
}
function equipment() { return { watts: Math.round(liveCams().length * 7 / 0.9 + net.switches.length * 25 + 30 + 250) }; }   // cameras on PoE, PoE switches, core switch, server
function updateRack() {
  rackDirty = false; invalidate();
  const live = liveCams(), sws = net.switches, D = direct();
  const a = assignCams(live, D ? [{ x: rack.pos.x, z: rack.pos.z }] : sws.map(s => ({ x: s.pos.x, z: s.pos.z })), net.ports);
  state.cams.forEach(c => { c.sw = -1; });
  live.forEach((c, i) => { c.sw = D ? (a.of[i] === 0 ? RACK : -1) : a.of[i]; c.cable = cableRun(c); });
  const key = `${sws.length}|${net.ports}`;
  if (key !== rackModelKey) { rackModelKey = key; buildNetModels(); }
  rackGroup.position.copy(rack.pos); rackGroup.rotation.y = (rack.yaw + 90) * DEG;   // local +z (cabinet front) -> facing yaw
  for (const s of sws) {   // hung on the wall: back of the cabinet against the wall (spots sit 0.16 m out from it)
    const f = new THREE.Vector3(Math.cos(s.yaw * DEG), 0, -Math.sin(s.yaw * DEG)), k = SW_DEPTH / 2 + 0.01 - 0.16;
    s.group.position.set(s.pos.x + f.x * k, SW_H - 0.3, s.pos.z + f.z * k); s.group.rotation.y = (s.yaw + 90) * DEG;
  }
  // cables: camera -> tray height -> along x -> along z -> down into its switch; switch uplinks the same way into the rack
  const pos = [], col = [], bad = new THREE.Color(0xd9786a), upC = new THREE.Color(0xffffff), fibC = new THREE.Color(0x7fd6ff);
  const route = (a, bx, bz, by, k) => {
    const pts = [a.clone(), new THREE.Vector3(a.x, TRAY_H, a.z), new THREE.Vector3(bx, TRAY_H, a.z), new THREE.Vector3(bx, TRAY_H, bz), new THREE.Vector3(bx, by, bz)];
    for (let i = 0; i < pts.length - 1; i++) { pos.push(...pts[i].toArray(), ...pts[i + 1].toArray()); col.push(k.r, k.g, k.b, k.r, k.g, k.b); }
  };
  const st = sws.map(() => ({ n: 0, drop: 0, longest: 0 }));
  let drop = 0, longest = 0, over = 0;
  let atRack = 0;
  for (const c of live) {
    const L = c.cable; drop += L; longest = Math.max(longest, L); if (L > MAX_RUN) over++;
    if (D) { if (c.sw === RACK) atRack++; route(c.pos, rack.pos.x, rack.pos.z, RACK_TOP, L > MAX_RUN || c.sw !== RACK ? bad : new THREE.Color(0xecbf84)); continue; }
    const j = c.sw >= 0 ? c.sw : sws.reduce((b, s, q) => dropTo(c, s.pos.x, s.pos.z) < dropTo(c, sws[b].pos.x, sws[b].pos.z) ? q : b, 0);
    if (c.sw >= 0) { st[j].n++; st[j].drop += L; st[j].longest = Math.max(st[j].longest, L); }
    if (sws[j] && (net.sel < 0 || net.sel === j)) route(c.pos, sws[j].pos.x, sws[j].pos.z, SW_H, L > MAX_RUN || c.sw < 0 ? bad : new THREE.Color(swColor(j)));
  }
  let upCat = 0, upFib = 0;
  sws.forEach((s, j) => {
    const u = uplinkTo(s.pos.x, s.pos.z); Object.assign(s, st[j], { uplink: u, fibre: u > MAX_RUN });
    if (u > MAX_RUN) upFib += u; else upCat += u;
    if (net.sel < 0 || net.sel === j) route(new THREE.Vector3(s.pos.x, SW_H, s.pos.z), rack.pos.x, rack.pos.z, RACK_TOP, u > MAX_RUN ? fibC : upC);
  });
  const g = cableLines.geometry; g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeBoundingSphere();
  const cat6 = drop + upCat;
  Object.assign(rack, { atRack, total: cat6 + upFib, drop, upCat, upFib, cat6, boxes: Math.ceil(cat6 / BOX_M), longest, over, noPort: a.over, eq: equipment() });
  renderNetPanel();
}
const fmtM = v => `${Math.round(v).toLocaleString()} m`;
function renderNetPanel() {
  $('#rackRoom').textContent = rack.room; $('#rackPin').classList.toggle('on', rack.pinned);
  $('#rackMeta').textContent = direct() ? `server · ${rack.atRack || 0}/${net.ports} cameras direct` : 'core switch · server';
  $('#rackMeta').classList.toggle('warn', direct() && !!rack.noPort);
  $('#swMinus').disabled = !net.switches.length;
  $('#swN').textContent = net.switches.length; if (document.activeElement !== $('#swPorts')) $('#swPorts').value = net.ports;
  const warn = [];
  if (rack.over) warn.push(`<span class="warn" title="Camera runs over ${MAX_RUN} m need a PoE extender or a closer switch">${rack.over} camera run${rack.over > 1 ? 's' : ''} over ${MAX_RUN} m</span>`);
  if (rack.noPort) warn.push(`<span class="warn" title="Add a switch or choose more ports">${rack.noPort} camera${rack.noPort > 1 ? 's' : ''} without a free port</span>`);
  if (rack.upFib) warn.push(`<span class="fib" title="Uplinks over ${MAX_RUN} m need fibre (or a switch closer to the rack)">fibre uplinks ${fmtM(rack.upFib)}</span>`);
  $('#rackCable').innerHTML = liveCams().length
    ? `Cat6 ≈ <b>${fmtM(rack.cat6)}</b> · <b>${rack.boxes}</b> box${rack.boxes === 1 ? '' : 'es'} of ${BOX_M} m<div class="rsub">${direct() ? `cameras → rack ${fmtM(rack.drop)} (no PoE switches: straight to the server)` : `cameras → switches ${fmtM(rack.drop)} · switches → rack ${fmtM(rack.upCat + rack.upFib)}`} · longest camera run ${fmtM(rack.longest)}</div>` + (warn.length ? `<div class="rsub">${warn.join(' · ')}</div>` : '')
    : 'No cameras yet';
  const P = ICON.pin, M = ICON.move, G = ICON.eye;
  $('#swList').innerHTML = net.switches.map((s, j) => `<div class="nrow${net.sel === j ? ' sel' : ''}" data-sw="${j}" title="Click to show only the cameras on ${swName(j)}">
    <i class="sq" style="background:${swColor(j)}"></i><span class="nname">${swName(j)}</span><span class="nroom">${s.room}</span>
    <span class="nmeta${s.n > net.ports ? ' warn' : ''}" title="${s.n} cameras on ${net.ports} ports · camera cable ${fmtM(s.drop || 0)} · uplink ${fmtM(s.uplink || 0)}${s.fibre ? ' (fibre)' : ''}">${s.n}/${net.ports} · ${fmtM((s.drop || 0) + (s.uplink || 0))}</span>
    <button class="ib${s.pinned ? ' on' : ''}" data-a="pin" title="${s.pinned ? 'Pinned: Best layout keeps it here. Click to free it' : 'Pin it here so Best layout keeps it'}">${P}</button>
    <button class="ib" data-a="move" title="Move: click its new wall spot">${M}</button>
    <button class="ib go" data-a="go" title="Walk to it">${G}</button></div>`).join('');
}
function selectSwitch(j) {
  net.sel = net.sel === j ? -1 : j;
  if (net.sel >= 0 && !state.showCables) setCables(true);
  rackDirty = true; invalidate();
}
function setCables(on) { state.showCables = on; cableLines.visible = on; $('#btnCables').classList.toggle('active', on); invalidate(); }
function goTo(p, yaw, dist = 2.2) {
  if (state.mode !== 'walk') setMode('walk');
  const f = new THREE.Vector3(Math.cos(yaw * DEG), 0, -Math.sin(yaw * DEG));
  player.pos.set(p.x + f.x * dist, 0, p.z + f.z * dist);
  player.yaw = Math.atan2(f.z, -f.x); player.pitch = -6 * DEG; player.vel.set(0, 0, 0);
}
function goToRack() { goTo(rack.pos, rack.yaw); player.pitch = -12 * DEG; }
const r2 = v => +v.toFixed(2);
function rackJSON() {
  return { pos: [r2(rack.pos.x), 0, r2(rack.pos.z)], yaw: rack.yaw, room: rack.room, pinned: rack.pinned, ports: net.ports,
    switches: net.switches.map(s => ({ pos: [r2(s.pos.x), 0, r2(s.pos.z)], yaw: s.yaw, room: s.room, pinned: s.pinned })) };
}
function applyRackJSON(r) {
  rack.pinned = !!r?.pinned;
  if (r && Array.isArray(r.pos)) placeRack(r.pos[0], r.pos[2], r.yaw ?? 0, r.room);
  net.ports = [8, 16, 24, 48].includes(r?.ports) ? r.ports : 24;
  while (net.switches.length) removeSwitch();
  if (r && Array.isArray(r.switches)) r.switches.forEach(s => makeSwitch({ x: s.pos[0], z: s.pos[2], yaw: s.yaw, room: s.room, pinned: s.pinned }));
  else setSwitchCount(5);
  rackDirty = true;
}

// ------------------------------------------------------------------ feed cards UI
const feedList = $('#feeds');
function makeCard(cam) {
  const el = document.createElement('div'); el.className = 'card'; el.dataset.id = cam.id;
  el.innerHTML = `
    <div class="feed" tabindex="0" title="Drag to turn the camera · double-click to look through it">
      <canvas class="screen"></canvas>
      <div class="vignette"></div>
    </div>
    <div class="bar">
      <span class="rid"></span><span class="ph"></span><input class="name" spellcheck="false" maxlength="40" aria-label="Camera name"/>
      <button class="ib" data-act="through" title="Look through this camera">${ICON.eye}</button>
      <button class="ib" data-act="aim" title="Point at: click what it should look at">${ICON.target}</button>
      <button class="ib" data-act="move" title="Move: click a new spot for it">${ICON.move}</button>
      <button class="ib danger" data-act="del" title="Delete camera">${ICON.trash}</button>
    </div>
    <div class="edit">
      <label>Type<select data-k="type"><option value="bullet">Bullet</option><option value="dome">Dome</option></select></label>
      <label>Mount<select data-k="mount"><option value="wall">Wall</option><option value="ceiling">Ceiling</option><option value="pole">Pole</option></select></label>
      <div class="sl"><span>Pan</span><input type="range" data-k="yaw" min="-180" max="180" step="0.5"><output></output></div>
      <div class="sl"><span>Tilt</span><input type="range" data-k="tilt" min="-15" max="90" step="0.5"><output></output></div>
      <div class="sl"><span>Zoom</span><input type="range" data-k="hfov" min="20" max="120" step="0.5"><output></output></div>
      <div class="sl"><span>Height</span><input type="range" data-k="h" min="0.5" max="8" step="0.05"><output></output></div>
    </div>`;
  feedList.appendChild(el); cam.card = el;
  cam.screen = $('.screen', el); cam.sctx = cam.screen.getContext('2d');
  const feed = $('.feed', el);
  el.addEventListener('pointerdown', () => {
    if (state.selected === cam) return;
    const before = el.getBoundingClientRect().top;
    selectCam(cam, false);
    feedList.scrollTop += el.getBoundingClientRect().top - before;   // keep the clicked card where it was
  });
  $('.name', el).addEventListener('input', e => { cam.name = e.target.value || cam.name; cam.label.textContent = cam.name; save(); });
  $$('.edit select', el).forEach(s => s.addEventListener('change', () => {
    cam[s.dataset.k] = s.value;
    if (s.dataset.k === 'mount' && s.value === 'ceiling' && cam.type !== 'dome') cam.type = 'dome';
    cam.buildVisual(); cam.update(); save();
  }));
  $$('.edit input[type=range]', el).forEach(r => r.addEventListener('input', () => {
    const v = +r.value, k = r.dataset.k;
    if (k === 'h') cam.pos.y = v; else cam[k] = v;
    cam.update(); save();
  }));
  $$('.bar .ib', el).forEach(b => b.addEventListener('click', e => {
    e.stopPropagation(); const a = b.dataset.act;
    if (a === 'through') toggleThrough(cam);
    if (a === 'aim') startPlacing({ kind: 'aim', cam });
    if (a === 'move') startPlacing({ kind: 'move', cam });
    if (a === 'del') {
      if (b.classList.contains('confirm')) deleteCam(cam);
      else { b.classList.add('confirm'); b.title = 'Click again to delete'; toast(`Click the bin again to delete “${cam.name}”`); setTimeout(() => { b.classList.remove('confirm'); b.title = 'Delete camera'; }, 2500); }
    }
  }));
  // PTZ-style drag on the feed
  let drag = null;
  feed.addEventListener('pointerdown', e => { if (e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, yaw: cam.yaw, tilt: cam.tilt, on: false }; feed.setPointerCapture(e.pointerId); });
  feed.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; drag.on = true; feed.classList.add('grab'); }
    const k = cam.hfov / feed.clientWidth;
    cam.yaw = wrap180(drag.yaw + (e.clientX - drag.x) * k); cam.tilt = clamp(drag.tilt + (e.clientY - drag.y) * k, -15, 90); cam.update();
  });
  const end = () => { if (drag) { if (drag.on) save(); drag = null; feed.classList.remove('grab'); } };
  feed.addEventListener('pointerup', end); feed.addEventListener('pointercancel', end);
  feed.addEventListener('dblclick', () => toggleThrough(cam));
  refreshCard(cam);
}
function wrap180(a) { return ((a + 180) % 360 + 360) % 360 - 180; }
function refreshCard(cam) {
  const el = cam.card; if (!el) return;
  $('.rid', el).textContent = String(cam.id).padStart(2, '0');
  const ph = phaseOf(cam), pe = $('.ph', el); pe.textContent = ph ? `P${ph}` : ''; pe.title = ph ? `Rollout phase ${ph}: ${PHASES[ph - 1].title}` : '';
  const ni = $('.name', el); if (document.activeElement !== ni) ni.value = cam.name;
  $('[data-k=type]', el).value = cam.type; $('[data-k=mount]', el).value = cam.mount;
  const set = (k, v, txt) => { const r = $(`[data-k=${k}]`, el); if (document.activeElement !== r) r.value = v; r.nextElementSibling.textContent = txt; };
  set('yaw', cam.yaw, `${cam.bearing().toFixed(0)}° ${compass(cam.bearing())}`);
  set('tilt', cam.tilt, `${cam.tilt.toFixed(0)}° down`);
  set('hfov', cam.hfov, `${cam.hfov.toFixed(0)}°`);
  set('h', cam.pos.y, `${cam.pos.y.toFixed(2)} m`);
}
const compass = b => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(b / 45) % 8];

function selectCam(cam, scroll) {
  if (cam && cam.card?.hidden) {   // selecting from a 3D tag shows its card
    camFilter = 'all';
    phaseNewOnly = false;
    applyFilter();
  }
  state.selected = cam;
  // only the selected camera shows its view: the prepared picture first, a live 3D view only once it changes
  if (cam && !cam.shown) { cam.shown = true; if (showStill(cam) && !PLAN_ONLY && !cam.live) cam.dirty = 0; }
  state.cams.forEach(c => c.syncVisibility());
  if (cam && scroll && cam.card) {
    const far = Math.abs(cam.card.getBoundingClientRect().top - feedList.getBoundingClientRect().top) > 1500;   // long jumps go straight there
    cam.card.scrollIntoView({ behavior: far ? 'auto' : 'smooth', block: 'nearest' });
  }
  updateCount();
}
function addCam(o, select = true) {
  const cam = new CCTV(o); state.cams.push(cam); makeCard(cam); rackDirty = true;
  if (camFilter !== 'all') cam.card.hidden = (camFilter === 'box') !== cam.box;
  if (select) selectCam(cam, true);
  updateCount(); save(); return cam;
}
function deleteCam(cam) {
  if (state.mode === 'through' && throughCam === cam) toggleThrough(null);
  state.cams = state.cams.filter(c => c !== cam); cam.dispose(); rackDirty = true; coverDirty = true; dotsDirty = true; invalidate();
  if (state.selected === cam) state.selected = null;
  updateCount(); save(); toast(`Deleted ${cam.name}`);
}
// ---- how many area cameras: the system places them for the most coverage; box cameras always stay
const planKeys = n => new Set(PLAN_AREA.slice(0, n).map(o => poseKey({ pos: new THREE.Vector3(...o.pos), yaw: o.yaw, tilt: o.tilt, hfov: o.hfov })));
function areaCams() { return state.cams.filter(c => !c.box); }
function updateAreaInfo() {
  // in a phase the phase decides the area cameras: the counter shows how many are live, and the coverage is in the phase line
  const inPh = phaseSel > 0;
  for (const s of ['#areaN', '#areaMinus', '#areaPlus']) $(s).disabled = inPh;
  $('#areaCtl').classList.toggle('locked', inPh);
  if (inPh) {
    $('#areaN').value = liveCams().filter(c => !c.box).length;
    $('#areaCov').textContent = 'set by the phase · All to change';
    return;
  }
  const area = areaCams(), n = area.length, keys = planKeys(n);
  const planned = n <= PLAN_AREA.length && area.every(c => keys.has(poseKey(c)));
  if (document.activeElement !== $('#areaN')) $('#areaN').value = n;
  const g = groundPct(state.cams);
  $('#areaCov').textContent = g === null ? (planned ? `${PLAN_COVERAGE[n]}% of the site covered` : 'your own layout') : `${g}% of the site ground in view${planned ? '' : ' · your own layout'}`;
}
// One coverage figure everywhere: the share of the site's ground (1 m cells, private rooms left out) that the cameras see,
// walls and roofs blocking the view (assets/coverage_data.js). null until that file is loaded.
function groundPct(cams) {
  if (!COVER || !COVER.cells.length) return null;
  const seen = new Set(); for (const c of cams) { const idx = coverOf(c); if (idx) for (const i of idx) seen.add(i); }
  return Math.round(seen.size / COVER.cells.length * 100);
}
// Every phase needs its ranked area cameras in the layout. A layout with fewer (an older save, or the count lowered
// under All) gets the plan's ranked cameras back, as many as the six phases use, keeping its boxes.
function ensurePhasePlan() {
  if (!phaseSel) return false;
  const need = PHASE_AREA[PHASE_AREA.length - 1], have = new Set(state.cams.map(c => c.name));
  if (PLAN_AREA.slice(0, need).every(o => have.has(o.name))) return false;
  setAreaCount(Math.max(areaCams().length, need), true);
  return true;
}
let areaTimer = 0;
function setAreaCount(n, now = false) {
  n = clamp(Math.round(+n || 0), 0, PLAN_AREA.length);
  $('#areaN').value = n; $('#areaCov').textContent = '…';
  clearTimeout(areaTimer);
  const apply = () => {
    const boxes = state.cams.filter(c => c.box).map(c => { const j = c.toJSON(); delete j.id; return j; });
    state.cams.slice().forEach(c => c.dispose()); state.cams = []; state.selected = null; state.nextId = 1;
    planCams(n, boxes.length ? boxes : PLAN_BOXES).forEach(o => addCam(o, false));
    optimizeNet(); updateRack(); updateCount(); applyFilter();
    { const f = state.cams.find(inPhase); if (f) selectCam(f, false); };
    save(); toast(`${n} area cameras + ${state.cams.filter(c => c.box).length} box cameras · ${groundPct(state.cams) ?? PLAN_COVERAGE[n]}% of the ground in view · switches and rack re-placed (pinned ones stay)`);
  };
  if (now) apply(); else areaTimer = setTimeout(apply, 350);   // let quick clicks on − / + settle first
}

let camFilter = 'all';
function applyFilter() {
  for (const c of state.cams) if (c.card) c.card.hidden = (camFilter !== 'all' && (camFilter === 'box') !== c.box) || !inPhase(c) || (phaseNewOnly && phaseSel > 0 && phaseOf(c) !== phaseSel);
  $$('#camFilter button').forEach(b => b.classList.toggle('active', b.dataset.f === camFilter));
  updatePhaseInfo();
}
function updatePhaseInfo() {
  $$('#phaseBar button').forEach(b => b.classList.toggle('active', +b.dataset.p === phaseSel));
  $$('#phaseView button').forEach(b => b.classList.toggle('active', (b.dataset.v === 'new') === phaseNewOnly));
  const el = $('#phaseInfo'); if (!el) return;
  const live = state.cams.filter(inPhase), nb = live.filter(c => c.box).length, na = live.length - nb;
  const g = phaseSel && live.length ? groundPct(live) : null, cov = g === null ? '' : ` · ${g}% of the site ground in view`;
  const head = phaseSel ? `Phase ${phaseSel} of ${PHASES.length} · ${PHASES[phaseSel - 1].title}` : 'All six phases';
  el.innerHTML = `<b>${head}</b> · ${live.length} cameras live (${nb} boxes, ${na} area)${cov}${phaseSel ? `<small>New in this phase: ${PHASES[phaseSel - 1].note}</small>` : ''}`;
  $('#camCount').textContent = live.length;
}
function setPhase(n) {
  phaseSel = n;
  try { localStorage.setItem(PHASE_KEY, String(n)); } catch (e) { /* storage unavailable */ }
  if (ensurePhasePlan()) toast(`The layout had too few area cameras for the phases: the plan's ${PHASE_AREA[PHASE_AREA.length - 1]} ranked area cameras are back`);
  if (state.selected && !inPhase(state.selected)) selectCam(null, false);
  updateCount(); rackDirty = true; dotsDirty = true; coverDirty = true; state.cams.forEach(c => c.syncVisibility()); invalidate();
  if (!state.selected) { const f = state.cams.find(inPhase); if (f) selectCam(f, false); }
  feedList.scrollTop = 0;
}
function updateCount() {
  updateAreaInfo();
  $('#emptyFeeds').hidden = state.cams.length > 0; applyFilter();
}

// ------------------------------------------------------------------ persistence
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ v: 2, cams: state.cams.map(c => c.toJSON()), nextId: state.nextId, rack: rackJSON() })); } catch (e) { /* storage unavailable */ }
}
function loadSaved() {
  try { const s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); if (s && Array.isArray(s.cams)) return s; } catch (e) { }
  return null;
}
// The plan: n area cameras (the first n of the ranked list in plan.js = most coverage for that count)
// plus one camera per box. Area cameras are numbered first, west to east, then the boxes.
function planCams(n, boxes = PLAN_BOXES) {
  const area = PLAN_AREA.slice(0, n).sort((a, b) => a.pos[0] - b.pos[0] || a.pos[2] - b.pos[2]);
  return [...area, ...boxes].map((o, i) => ({ ...o, id: i + 1 }));
}
const DEFAULT_CAMS = planCams(DEFAULT_AREA);

// ------------------------------------------------------------------ placement / picking
const raycaster = new THREE.Raycaster(); raycaster.firstHitOnly = true;
raycaster.layers.enable(LAYER_ROOF);
const ndc = new THREE.Vector2();
let ghost = null;
function viewRect() { return $('#view').getBoundingClientRect(); }
function pick(clientX, clientY) {
  const r = viewRect(); ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, mainCam);
  raycaster.layers.set(0); if (state.showRoofs) raycaster.layers.enable(LAYER_ROOF);
  const hits = raycaster.intersectObjects(staticMeshes.filter(m => m.material.name !== 'Glass'), false);
  if (!hits.length) return null;
  const h = hits[0]; const n = h.face.normal.clone();
  if (n.dot(raycaster.ray.direction) > 0) n.negate();
  return { point: h.point, normal: n };
}
function mountFromHit(hit) {
  const n = hit.normal, p = hit.point.clone();
  if (n.y > 0.7) {         // floor / ground → pole mount (or roof top)
    const onRoof = p.y > 2.5;
    const h = onRoof ? p.y + 0.6 : Math.max(state.mountHeight + 0.7, 3.5);
    return { pos: new THREE.Vector3(p.x, h, p.z), mount: onRoof ? 'wall' : 'pole', type: 'bullet', yaw: player.yaw / DEG, tilt: 25 };
  }
  if (n.y < -0.6) {        // ceiling / soffit → dome
    return { pos: p.addScaledVector(n, 0.06), mount: 'ceiling', type: 'dome', yaw: player.yaw / DEG, tilt: 40 };
  }
  const hn = new THREE.Vector3(n.x, 0, n.z).normalize();
  const y = Math.max(p.y, state.mountHeight);
  return { pos: new THREE.Vector3(p.x, y, p.z).addScaledVector(hn, 0.26), mount: 'wall', type: 'bullet', yaw: Math.atan2(-hn.z, hn.x) / DEG, tilt: 22 };
}
function startPlacing(p) {
  if (state.mode === 'through') toggleThrough(null);
  state.placing = p;
  document.body.classList.add('placing');
  const msg = p.kind === 'rack' ? 'Click the floor where the rack should stand · Esc to cancel'
    : p.kind === 'switch' ? `Click the wall where ${swName(p.j)} should hang · Esc to cancel`
    : p.kind === 'new' ? 'Click a wall, ceiling or the ground to place the camera · Esc to cancel'
    : p.kind === 'move' ? `Click the new mounting point for “${p.cam.name}” · Esc to cancel`
      : `Click the point “${p.cam.name}” should look at · Esc to cancel`;
  $('#hint').textContent = msg; $('#hint').hidden = false;
  if (!PLAN_ONLY && p.kind !== 'aim' && p.kind !== 'rack' && p.kind !== 'switch') { ghost = buildCamModel('bullet', true); scene.add(ghost); ghost.visible = false; }
  $('#btnAdd').classList.toggle('active', p.kind === 'new');
}
function stopPlacing() {
  state.placing = null; document.body.classList.remove('placing'); $('#hint').hidden = true;
  if (ghost) { scene.remove(ghost); ghost = null; }
  invalidate();
  $('#btnAdd').classList.remove('active');
}
function onPlaceMove(e) {
  if (!state.placing || !ghost) return;
  const hit = pick(e.clientX, e.clientY); if (!hit) { ghost.visible = false; return; }
  const m = mountFromHit(hit);
  ghost.visible = true; ghost.position.copy(m.pos); invalidate();
  ghost.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), dirFrom(m.yaw * DEG, m.tilt * DEG), new THREE.Vector3(0, 1, 0)));
}
function onPlaceClick(e) {
  const p = state.placing; const hit = pick(e.clientX, e.clientY);
  if (!hit) return;
  if (p.kind === 'rack') {
    // stand on the floor; back onto the nearest wall within 1.5 m
    const fp = hit.normal.y > 0.7 ? hit.point.clone() : hit.point.clone().addScaledVector(hit.normal, 0.45).setY(0);
    let best = null;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      raycaster.set(new THREE.Vector3(fp.x, 1.0, fp.z), new THREE.Vector3(dx, 0, dz)); raycaster.far = 1.5;
      const h = raycaster.intersectObjects(staticMeshes, false)[0];
      if (h && (!best || h.distance < best.d)) best = { d: h.distance, dx, dz, p: h.point };
    }
    raycaster.far = Infinity;
    if (best) placeRack(best.p.x - best.dx * 0.42, best.p.z - best.dz * 0.42, Math.atan2(best.dz, -best.dx) / DEG);
    else placeRack(fp.x, fp.z, rack.yaw);
    rack.pinned = true; updateRack(); save(); stopPlacing(); toast(`Rack moved and pinned · Cat6 ≈ ${fmtM(rack.cat6)}`); return;
  }
  if (p.kind === 'switch') {
    // a known wall spot nearby, else the nearest wall within 1.5 m of where you clicked
    const fp = hit.normal.y > 0.7 ? hit.point.clone() : hit.point.clone().addScaledVector(hit.normal, 0.3);
    const s = net.switches[p.j], spot = nearestSpot(fp.x, fp.z, 2.5);
    if (spot) setSwitch(s, spot);
    else {
      let best = null;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        raycaster.set(new THREE.Vector3(fp.x, SW_H, fp.z), new THREE.Vector3(dx, 0, dz)); raycaster.far = 1.5;
        const h = raycaster.intersectObjects(staticMeshes, false)[0];
        if (h && (!best || h.distance < best.d)) best = { d: h.distance, dx, dz, p: h.point };
      }
      raycaster.far = Infinity;
      if (best) setSwitch(s, { x: best.p.x - best.dx * 0.16, z: best.p.z - best.dz * 0.16, yaw: Math.atan2(best.dz, -best.dx) / DEG });
      else setSwitch(s, { x: fp.x, z: fp.z });
    }
    s.pinned = true; updateRack(); save(); stopPlacing(); toast(`${swName(p.j)} moved to ${s.room} and pinned · Cat6 ≈ ${fmtM(rack.cat6)}`); return;
  }
  if (p.kind === 'aim') {
    const d = hit.point.clone().sub(p.cam.pos);
    p.cam.yaw = Math.atan2(-d.z, d.x) / DEG; p.cam.tilt = clamp(Math.atan2(-d.y, Math.hypot(d.x, d.z)) / DEG, -15, 90);
    p.cam.update(); save(); stopPlacing(); toast(`${p.cam.name} aimed`); return;
  }
  const m = mountFromHit(hit);
  if (p.kind === 'move') {
    Object.assign(p.cam, { mount: m.mount, yaw: m.yaw, tilt: m.tilt }); p.cam.pos.copy(m.pos);
    if (m.mount === 'ceiling') p.cam.type = 'dome';
    p.cam.buildVisual(); p.cam.update(); save(); stopPlacing(); toast(`${p.cam.name} moved`); return;
  }
  const cam = addCam({ pos: m.pos.toArray(), mount: m.mount, type: m.type, yaw: m.yaw, tilt: m.tilt, hfov: m.type === 'dome' ? 100 : 90, range: 18 });
  toast(`${cam.name} added — drag its screen to turn it`);
  if (!e.shiftKey) stopPlacing();
}

// ------------------------------------------------------------------ modes & navigation
let throughCam = null;
function setMode(m) {
  if (state.mode === 'through') { throughCam = null; $('#throughBar').hidden = true; }
  const prev = state.mode; state.mode = m; dotsDirty = true; invalidate();
  $$('.seg button').forEach(b => b.classList.toggle('active', b.dataset.mode === m));
  document.body.dataset.mode = m;
  if (m === 'overview' && prev !== 'overview') {
    const from = { p: mainCam.position.clone(), q: mainCam.quaternion.clone() };
    orbit.target.set(player.pos.x * 0.3, 0, player.pos.z * 0.3);
    tween = { from, t: 0, dur: 0.9 };
  } else if ((m === 'walk' || m === 'fly') && prev === 'overview') {
    tween = { from: { p: mainCam.position.clone(), q: mainCam.quaternion.clone() }, t: 0, dur: 0.8 };
  }
  if (m === 'walk') { player.flyY = player.eye; resolveCollision(player.pos); }
  if (prev !== m) toast({ walk: 'Arrow keys to walk · drag to look around', overview: 'Drag to rotate · scroll to zoom · right-drag to move' }[m] || '');
}
function toggleThrough(cam) {
  if (PLAN_ONLY) return;
  if (!cam || (state.mode === 'through' && throughCam === cam)) {
    throughCam = null; state.mode = 'walk'; document.body.dataset.mode = 'walk'; $('#throughBar').hidden = true;
    $$('.seg button').forEach(b => b.classList.toggle('active', b.dataset.mode === 'walk'));
    return;
  }
  throughCam = cam; state.mode = 'through'; document.body.dataset.mode = 'through'; invalidate();
  $$('.seg button').forEach(b => b.classList.remove('active'));
  selectCam(cam, true);
  $('#throughName').textContent = `CAM-${String(cam.id).padStart(2, '0')} · ${cam.name}`;
  $('#throughBar').hidden = false;
}

function walkPose(outPos, outQuat) {
  const eyeY = state.mode === 'fly' ? player.flyY : player.eye;
  outPos.set(player.pos.x, eyeY, player.pos.z);
  const d = new THREE.Vector3(Math.cos(player.pitch) * Math.cos(player.yaw), Math.sin(player.pitch), -Math.cos(player.pitch) * Math.sin(player.yaw));
  const m = new THREE.Matrix4().lookAt(outPos, outPos.clone().add(d), new THREE.Vector3(0, 1, 0));
  outQuat.setFromRotationMatrix(m);
}
function orbitPose(outPos, outQuat) {
  const t = orbit.target;
  outPos.set(t.x + orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta), t.y + orbit.radius * Math.cos(orbit.phi), t.z + orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta));
  const m = new THREE.Matrix4().lookAt(outPos, t, new THREE.Vector3(0, 1, 0)); outQuat.setFromRotationMatrix(m);
}
const tp = new THREE.Vector3(), tq = new THREE.Quaternion();
function updateNavigation(dt) {
  // dragging with the cursor held against a screen edge keeps turning (about half a turn every 2 s)
  if (look && (look.edgeX || look.edgeY)) lookDrag(look.edgeX * 500 * dt, look.edgeY * 500 * dt);
  const typing = document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
  const k = c => !typing && keys.has(c);
  if (state.mode === 'walk' || state.mode === 'fly') {
    const fly = state.mode === 'fly';
    const turn = (k('ArrowLeft') ? 1 : 0) - (k('ArrowRight') ? 1 : 0);
    player.yaw += turn * 1.9 * dt;
    let fw = (k('ArrowUp') || k('KeyW') ? 1 : 0) - (k('ArrowDown') || k('KeyS') ? 1 : 0);
    let st = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
    fw += padState.fw; st += padState.st; player.yaw += padState.turn * 1.9 * dt;
    const speed = (k('ShiftLeft') || k('ShiftRight') ? 2.4 : 1) * (fly ? 9 : 3.4);
    const f = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw)), r = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
    const want = f.multiplyScalar(fw).add(r.multiplyScalar(st));
    if (want.lengthSq() > 1) want.normalize();
    want.multiplyScalar(speed);
    player.vel.lerp(want, 1 - Math.exp(-dt * 10));
    const stepLen = player.vel.length() * dt, steps = Math.max(1, Math.ceil(stepLen / 0.2));
    for (let i = 0; i < steps; i++) {
      player.pos.addScaledVector(player.vel, dt / steps);
      if (!fly) resolveCollision(player.pos);
    }
    if (fly) {
      const up = (k('KeyE') || k('PageUp') ? 1 : 0) - (k('KeyQ') || k('PageDown') ? 1 : 0);
      player.flyY = clamp(player.flyY + up * 6 * dt, 0.6, 80);
    }
    walkPose(tp, tq);
  } else if (state.mode === 'overview') {
    const turn = (k('ArrowLeft') ? 1 : 0) - (k('ArrowRight') ? 1 : 0); orbit.theta -= turn * dt * 1.2;
    const z = (k('ArrowUp') || k('KeyW') ? 1 : 0) - (k('ArrowDown') || k('KeyS') ? 1 : 0); orbit.radius = clamp(orbit.radius * (1 - z * dt * 1.2), 12, 220);
    orbitPose(tp, tq);
  } else if (state.mode === 'through' && throughCam) {
    tp.copy(throughCam.cam.position); tq.copy(throughCam.cam.quaternion);
  }
  if (tween) {
    tween.t += dt; const a = clamp(tween.t / tween.dur, 0, 1), e = a < 0.5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2;
    mainCam.position.lerpVectors(tween.from.p, tp, e); mainCam.quaternion.slerpQuaternions(tween.from.q, tq, e);
    if (a >= 1) tween = null;
  } else { mainCam.position.copy(tp); mainCam.quaternion.copy(tq); }
}

// pointer look / orbit
let look = null;
function lookDrag(dx, dy) {
  if (state.mode === 'overview') {
    if (look.button === 2 || look.shift) {
      const s = orbit.radius * 0.0016; const f = new THREE.Vector3(Math.cos(orbit.theta), 0, Math.sin(orbit.theta)), r = new THREE.Vector3(-Math.sin(orbit.theta), 0, Math.cos(orbit.theta));
      orbit.target.addScaledVector(r, -dx * s).addScaledVector(f, -dy * s);
      orbit.target.x = clamp(orbit.target.x, -70, 70); orbit.target.z = clamp(orbit.target.z, -45, 45);
    } else { orbit.theta += dx * 0.005; orbit.phi = clamp(orbit.phi - dy * 0.004, 8 * DEG, 85 * DEG); }
  } else if (state.mode === 'walk' || state.mode === 'fly') {
    player.yaw -= dx * 0.0032; player.pitch = clamp(player.pitch - dy * 0.0028, -85 * DEG, 85 * DEG);
  } else if (state.mode === 'through' && throughCam) {
    const kk = throughCam.hfov / $('#view').clientWidth;
    throughCam.yaw = wrap180(throughCam.yaw - dx * kk); throughCam.tilt = clamp(throughCam.tilt - dy * kk, -15, 90); throughCam.update();
  }
}
function bindViewInput() {
  const v = $('#view');
  v.addEventListener('contextmenu', e => e.preventDefault());
  v.addEventListener('pointerdown', e => {
    // controls drawn over the view (site plan, arrows, labels, bars) handle their own clicks
    if (e.target.closest('#minimapWrap, #pad, #throughBar, .cam-label')) return;
    v.focus();
    if (state.placing) { if (e.button === 0) onPlaceClick(e); return; }
    look = { x: e.clientX, y: e.clientY, button: e.button, moved: 0 }; v.setPointerCapture(e.pointerId); v.classList.add('grab');
  });
  v.addEventListener('pointermove', e => {
    if (state.placing) { onPlaceMove(e); return; }
    if (!look) return;
    const dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY; look.moved += Math.abs(dx) + Math.abs(dy);
    // the cursor cannot go past the screen edge: while it rests there, keep turning that way (see updateNavigation)
    look.edgeX = e.screenX <= 1 ? -1 : e.screenX >= screen.width - 2 ? 1 : 0;
    look.edgeY = e.screenY <= 1 ? -1 : e.screenY >= screen.height - 2 ? 1 : 0;
    look.shift = e.shiftKey;
    lookDrag(dx, dy);
  });
  const end = e => {
    if (look && look.moved < 4 && state.mode !== 'through') {
      // simple click: select a camera if clicked near one
      const r = viewRect(); let best = null, bd = 28;
      for (const c of state.cams) { const s = c.pos.clone().project(mainCam); if (s.z > 1) continue; const sx = (s.x + 1) / 2 * r.width + r.left, sy = (1 - s.y) / 2 * r.height + r.top; const d = Math.hypot(sx - e.clientX, sy - e.clientY); if (d < bd) { bd = d; best = c; } }
      if (best) selectCam(best, true);
    }
    if (look && state.mode === 'through' && throughCam) save();
    look = null; v.classList.remove('grab');
  };
  v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
  v.addEventListener('wheel', e => {
    e.preventDefault();
    if (state.mode === 'overview') orbit.radius = clamp(orbit.radius * (1 + Math.sign(e.deltaY) * 0.1), 12, 220);
    else if (state.mode === 'through' && throughCam) { throughCam.hfov = clamp(throughCam.hfov + Math.sign(e.deltaY) * 3, 20, 120); throughCam.update(); save(); }
  }, { passive: false });
  window.addEventListener('keydown', e => {
    const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '');
    if (typing) { if (e.key === 'Escape') document.activeElement.blur(); return; }
    if (e.code.startsWith('Arrow') || e.code === 'Space' || e.code === 'PageUp' || e.code === 'PageDown') e.preventDefault();
    keys.add(e.code);
    if (e.key === 'Escape') { if (state.placing) stopPlacing(); else if (state.mode === 'through') toggleThrough(null); else if (!$('#help').hidden) $('#help').hidden = true; else closeMenu(); }
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
}

// on-screen pad (mouse / touch)
const padState = { fw: 0, st: 0, turn: 0 };
function bindPad() {
  $$('#pad button').forEach(b => {
    const set = v => { const [k, val] = b.dataset.pad.split(':'); padState[k] = v ? +val : 0; };
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); set(true); b.classList.add('on'); });
    const off = () => { set(false); b.classList.remove('on'); };
    b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  });
}

// ------------------------------------------------------------------ minimap
const MM = { minX: -57, maxX: 57, minZ: -27.5, maxZ: 27.5 };
let mmBase = null;
function renderPlanImage(width) {
  const w = width, h = Math.round(width * (MM.maxZ - MM.minZ) / (MM.maxX - MM.minX));
  const cam = new THREE.OrthographicCamera(MM.minX, MM.maxX, -MM.minZ, -MM.maxZ, 1, 200);
  cam.position.set(0, 100, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0); cam.layers.set(0);
  // top/bottom map: camera up = -z, so screen-up is north
  cam.top = -MM.minZ; cam.bottom = -MM.maxZ; cam.left = MM.minX; cam.right = MM.maxX; cam.updateProjectionMatrix();
  const rt = new THREE.WebGLRenderTarget(w, h, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const fog = scene.fog; scene.fog = null; sky.visible = false; groundFar.visible = false; const bg = scene.background; scene.background = new THREE.Color(0xcbb38c);
  renderer.setRenderTarget(rt); renderer.setScissorTest(false); renderer.clear(); renderer.render(scene, cam);
  const buf = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(rt, 0, 0, w, h, buf);
  renderer.setRenderTarget(null); scene.fog = fog; sky.visible = true; groundFar.visible = true; scene.background = bg; rt.dispose();
  const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d'); const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) img.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  ctx.putImageData(img, 0, 0); return c;
}
const w2m = (x, z, W, H) => [(x - MM.minX) / (MM.maxX - MM.minX) * W, (z - MM.minZ) / (MM.maxZ - MM.minZ) * H];
function drawCamsOnPlan(ctx, W, H, opts = {}) {
  if (COVER) {
    if (opts.allCones) { const cv = document.createElement('canvas'); cv.width = covCanvas.width; cv.height = covCanvas.height; opts.missing = paintCover(cv, state.cams); ctx.drawImage(cv, 0, 0, W, H); }
    else { if (coverDirty) updateCover(); opts.missing = coverMissing; ctx.drawImage(covCanvas, 0, 0, W, H); }
  }
  if (opts.cables) {
    ctx.save(); ctx.lineWidth = opts.lw || 1;
    const leg = (x0, z0, x1, z1) => { ctx.beginPath(); ctx.moveTo(...w2m(x0, z0, W, H)); ctx.lineTo(...w2m(x1, z0, W, H)); ctx.lineTo(...w2m(x1, z1, W, H)); ctx.stroke(); };
    for (const c of state.cams) {
      if (c.sw === RACK) { ctx.strokeStyle = (c.cable || 0) > MAX_RUN ? 'rgba(217,120,106,0.95)' : '#ecbf84'; leg(c.pos.x, c.pos.z, rack.pos.x, rack.pos.z); continue; }
      const s = net.switches[c.sw]; if (!s || (net.sel >= 0 && net.sel !== c.sw)) continue;
      ctx.strokeStyle = (c.cable || 0) > MAX_RUN ? 'rgba(217,120,106,0.95)' : swColor(c.sw);
      leg(c.pos.x, c.pos.z, s.pos.x, s.pos.z);
    }
    ctx.lineWidth = (opts.lw || 1) * 2.2; ctx.setLineDash([6 * (opts.lw || 1), 4 * (opts.lw || 1)]);
    net.switches.forEach((s, j) => { if (net.sel >= 0 && net.sel !== j) return; ctx.strokeStyle = s.fibre ? '#3aa6d9' : '#161311'; leg(s.pos.x, s.pos.z, rack.pos.x, rack.pos.z); });
    ctx.restore();
  }
  for (const c of opts.allCones ? state.cams : liveCams()) {   // the map shows the current phase; the report the whole plan
    const [x, y] = w2m(c.pos.x, c.pos.z, W, H);
    const a = -c.yaw * DEG, half = c.hfov * DEG / 2, len = Math.min(c.range, 30) / (MM.maxX - MM.minX) * W * (opts.coneScale || 1);
    const sel = state.selected === c;
    // cones: only where no shaded ground is known (the shading is drawn first, see below)
    if ((sel || state.showCoverage || opts.allCones) && (!COVER || (opts.missing || []).includes(c))) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, len, a - half, a + half); ctx.closePath();
      ctx.fillStyle = sel ? 'rgba(236,191,132,0.35)' : 'rgba(236,191,132,0.18)'; ctx.fill();
      ctx.strokeStyle = sel ? 'rgba(236,191,132,0.95)' : 'rgba(236,191,132,0.5)'; ctx.lineWidth = opts.lw || 1; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x, y, opts.dot || 3.5, 0, Math.PI * 2); ctx.fillStyle = sel ? '#ecbf84' : '#c59b63'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = opts.lw || 1; ctx.stroke();
    if (opts.labels) { ctx.font = `600 ${opts.font || 11}px Inter, system-ui, sans-serif`; ctx.fillStyle = '#161311'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; const t = `CAM-${String(c.id).padStart(2, '0')}`; ctx.strokeText(t, x + 7, y - 7); ctx.fillText(t, x + 7, y - 7); }
  }
}

// ------------------------------------------------------------------ seen area (shaded ground)
// The ground every planned camera sees ships in assets/coverage_data.js (1 m cells, walls block the view).
// A camera moved away from the plan is worked out here against the walls (3D only; the 2D plan falls back to a wedge).
let COVER = null, coverDirty = true;
const liveCover = new Map();
const COV_PX = 6;                                      // pixels per metre of the shading canvas
const covCanvas = document.createElement('canvas');
covCanvas.width = Math.round((MM.maxX - MM.minX) * COV_PX); covCanvas.height = Math.round((MM.maxZ - MM.minZ) * COV_PX);
const covTex = new THREE.CanvasTexture(covCanvas); covTex.colorSpace = THREE.SRGBColorSpace;
const covPlane = new THREE.Mesh(new THREE.PlaneGeometry(MM.maxX - MM.minX, MM.maxZ - MM.minZ),
  new THREE.MeshBasicMaterial({ map: covTex, transparent: true, depthWrite: false, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
covPlane.rotation.x = -Math.PI / 2; covPlane.position.set((MM.minX + MM.maxX) / 2, 0.12, (MM.minZ + MM.maxZ) / 2);
covPlane.layers.set(LAYER_GIZMO); covPlane.renderOrder = 2; covPlane.visible = false; scene.add(covPlane);
function coverOf(c) {
  if (!COVER) return null;
  const k = poseKey(c); if (COVER.cams[k]) return COVER.cams[k];
  if (liveCover.has(k)) return liveCover.get(k);
  if (!collider) return null;
  c.cam.updateMatrixWorld(); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(c.cam.projectionMatrix, c.cam.matrixWorldInverse));
  // same rule as the optimizer: as far as a 4 MP camera still gives 62 px/m with this lens (9 m inside a box)
  const reach = c.box ? 9 : 2688 / (2 * 62 * Math.tan(c.hfov * DEG / 2));
  const o = c.cam.position, ray = new THREE.Ray(), p = new THREE.Vector3(), out = [];
  COVER.cells.forEach(([x, z], i) => {
    p.set(x, 1.0, z); const L = p.distanceTo(o); if (L > reach || !fr.containsPoint(p)) return;
    ray.origin.copy(o); ray.direction.copy(p).sub(o).divideScalar(L);
    const h = collider.raycastFirst(ray, THREE.DoubleSide); if (!h || h.distance > L - 0.15) out.push(i);
  });
  if (liveCover.size > 200) liveCover.clear();
  liveCover.set(k, out); return out;
}
// paint the ground seen by `list` onto a canvas mapped like the site plan: one camera strongly, several as one even map
const unionCanvas = document.createElement('canvas');
function paintCover(cv, list) {
  const W = cv.width, H = cv.height, s = W / (MM.maxX - MM.minX), half = COVER ? COVER.cell / 2 : 0.5;
  if (unionCanvas.width !== W || unionCanvas.height !== H) { unionCanvas.width = W; unionCanvas.height = H; }
  const u = unionCanvas.getContext('2d'); u.clearRect(0, 0, W, H); u.fillStyle = '#2ecc71';   // green reads as "seen" on sand and concrete
  const missing = [];
  for (const c of list) {
    const idx = coverOf(c); if (!idx) { missing.push(c); continue; }
    for (const i of idx) { const [x, z] = COVER.cells[i]; u.fillRect((x - half - MM.minX) * s, (z - half - MM.minZ) * s, 2 * half * s + 0.5, 2 * half * s + 0.5); }
  }
  // overlaps do not darken: the union is laid down once at a fixed strength
  const g = cv.getContext('2d'); g.clearRect(0, 0, W, H); g.globalAlpha = list.length === 1 ? 0.75 : 0.5; g.drawImage(unionCanvas, 0, 0); g.globalAlpha = 1;
  return missing;     // cameras with no shading (drawn as a wedge on the plans)
}
let coverMissing = [];
function updateCover() {
  coverDirty = false;
  const list = state.showCoverage ? state.cams.filter(inPhase) : (state.selected ? [state.selected] : []);
  coverMissing = paintCover(covCanvas, list);
  covTex.needsUpdate = true; covPlane.visible = !!COVER && list.length > 0;
  invalidate();
}

// the rack (gold square) and every switch (its colour, with its number)
function drawRackOnPlan(ctx, W, H, s = 1) {
  const [x, y] = w2m(rack.pos.x, rack.pos.z, W, H);
  ctx.fillStyle = '#ecbf84'; ctx.strokeStyle = '#161311'; ctx.lineWidth = 1.5 * s;
  ctx.fillRect(x - 5 * s, y - 5 * s, 10 * s, 10 * s); ctx.strokeRect(x - 5 * s, y - 5 * s, 10 * s, 10 * s);
  ctx.font = `700 ${7 * s}px Segoe UI, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  net.switches.forEach((sw, j) => {
    const [a, b] = w2m(sw.pos.x, sw.pos.z, W, H), r = (net.sel === j ? 6 : 4.5) * s;
    ctx.fillStyle = swColor(j); ctx.fillRect(a - r, b - r, 2 * r, 2 * r); ctx.strokeRect(a - r, b - r, 2 * r, 2 * r);
    ctx.fillStyle = '#161311'; ctx.fillText(String(j + 1), a, b + 0.5 * s);
  });
  ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
}
function drawMinimap() {
  const cv = $('#minimap'), ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  if (mmBase) ctx.drawImage(mmBase, 0, 0, W, H);
  drawCamsOnPlan(ctx, W, H, { dot: 3.2 * (W / 300), cables: state.showCables });
  drawRackOnPlan(ctx, W, H, W / 300);
  // player
  let px, pz, yaw;
  if (state.mode === 'overview') { px = orbit.target.x; pz = orbit.target.z; yaw = Math.PI / 2 - orbit.theta - Math.PI / 2; yaw = -orbit.theta + Math.PI; }
  else { px = player.pos.x; pz = player.pos.z; yaw = player.yaw; }
  if (state.mode === 'through' && throughCam) { px = throughCam.pos.x; pz = throughCam.pos.z; yaw = throughCam.yaw * DEG; }
  const [x, y] = w2m(px, pz, W, H); const s = W / 300;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-yaw);
  ctx.beginPath(); ctx.moveTo(9 * s, 0); ctx.lineTo(-6 * s, 5.5 * s); ctx.lineTo(-3 * s, 0); ctx.lineTo(-6 * s, -5.5 * s); ctx.closePath();
  ctx.fillStyle = '#d9786a'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
function bindMinimap() {
  const cv = $('#minimap');
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(); const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
    const x = MM.minX + u * (MM.maxX - MM.minX), z = MM.minZ + v * (MM.maxZ - MM.minZ);
    if (state.mode === 'overview') { orbit.target.set(x, 0, z); return; }
    if (state.mode === 'through') toggleThrough(null);
    const from = { p: mainCam.position.clone(), q: mainCam.quaternion.clone() };
    player.pos.set(x, 0, z); if (state.mode === 'walk') resolveCollision(player.pos);
    player.vel.set(0, 0, 0); tween = { from, t: 0, dur: 0.6 };
  });
}

// ------------------------------------------------------------------ feed compositing
const quadScene = new THREE.Scene(), quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quadMat = new THREE.ShaderMaterial({
  uniforms: { map: { value: null }, t: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `uniform sampler2D map; uniform float t; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + t) * 43758.5453); }
    void main(){ vec3 c = texture2D(map, vUv).rgb;
      // ACES-ish tone map + sRGB, slight CCTV grade
      c *= 0.8; c = (c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14); c = clamp(c,0.,1.);
      c = pow(c, vec3(1.0/2.2));
      float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, 0.88);
      c += (h(vUv*vec2(640.,360.)) - 0.5) * 0.035;
      gl_FragColor = vec4(c, 1.0); }`,
  depthTest: false, depthWrite: false,
});
quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat));
// One shared buffer draws every feed and only cards on screen are redrawn, so graphics memory stays the same
// however many cameras there are. Each picture is graded into a scratch corner of the 3D view (painted over by
// the main view right after) and copied into its card's own canvas in the same frame.
const feedRT = new THREE.WebGLRenderTarget(640, 360, { samples: 0, type: THREE.HalfFloatType });
feedRT.texture.colorSpace = THREE.LinearSRGBColorSpace;
let rr = 0;
function feedVisible(c) {
  if (!c.card || c.card.hidden) return false; const r = c.screen.getBoundingClientRect(), p = feedList.getBoundingClientRect();
  return r.bottom > p.top && r.top < p.bottom && r.width > 0;
}
// grade one camera's view into a scratch corner of the 3D view and copy it into `out` (a canvas)
function drawFeed(c, out, w) {
  const H = window.innerHeight, v = viewRect(), pr = renderer.getPixelRatio(), bufH = renderer.domElement.height;
  w = Math.max(2, Math.min(w, Math.floor(v.width * pr))); const h = Math.round(w / FEED_ASPECT);
  if (feedRT.width !== w || feedRT.height !== h) feedRT.setSize(w, h);
  renderer.setRenderTarget(feedRT); renderer.setScissorTest(false);
  renderer.toneMapping = THREE.NoToneMapping; renderer.clear(); renderer.render(scene, c.cam); renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setRenderTarget(null);
  if (out.width !== w || out.height !== h) { out.width = w; out.height = h; }
  const cw = w / pr, ch = h / pr;
  renderer.setViewport(v.left, H - v.bottom, cw, ch); renderer.setScissor(v.left, H - v.bottom, cw, ch); renderer.setScissorTest(true);
  quadMat.uniforms.map.value = feedRT.texture; renderer.render(quadScene, quadCam);
  out.getContext('2d').drawImage(renderer.domElement, Math.round(v.left * pr), bufH - Math.round((H - v.bottom) * pr) - h, w, h, 0, 0, w, h);
  renderer.setScissorTest(false);
}
function renderFeeds(budget) {
  const vis = state.cams.filter(feedVisible); if (!vis.length) return false;
  // only cameras that changed (moved, edited, or you walked into / out of their view); selected first
  const order = [], sel = state.selected;
  if (sel && sel.dirty > 0 && vis.includes(sel)) order.push(sel);
  for (const c of vis) if (order.length < budget && c.dirty > 0 && c !== sel) order.push(c);
  if (!order.length) return false;
  for (const c of order) { drawFeed(c, c.screen, Math.min(FEED_W, Math.round(c.screen.getBoundingClientRect().width * renderer.getPixelRatio()))); c.dirty = 0; c.live = true; }
  return true;
}

// ------------------------------------------------------------------ prepared pictures (assets/views_data.js)
// Every planned camera ships with a picture of its view, so screens need no 3D work until a camera changes,
// and the 2D plan mode can still show what each camera sees.
let VIEWS = null, planImg = null;
const poseKey = c => [c.pos.x.toFixed(2), c.pos.y.toFixed(2), c.pos.z.toFixed(2), (+c.yaw).toFixed(1), (+c.tilt).toFixed(1), (+c.hfov).toFixed(0)].join('|');
const viewFor = c => { const url = VIEWS?.views?.[poseKey(c)]; return url ? { url } : null; };
const imgCache = new Map();
function loadImage(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
function loadScript(src) { return new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); }); }
// show the prepared picture (true) or, in plan mode, a note that the view changed (false)
function showStill(c) {
  const v = viewFor(c); if (!c.screen) return false;
  if (!v) {
    if (PLAN_ONLY) { const g = c.screen.getContext('2d'); c.screen.width = 480; c.screen.height = 270; g.fillStyle = '#0d0b0a'; g.fillRect(0, 0, 480, 270); g.fillStyle = '#a39686'; g.font = '16px Segoe UI, sans-serif'; g.textAlign = 'center'; g.fillText('View changed · the picture updates in the 3D view', 240, 140); }
    return false;
  }
  const draw = img => { if (viewFor(c)?.url !== v.url || (c.live && !PLAN_ONLY)) return; c.screen.width = img.width; c.screen.height = img.height; c.screen.getContext('2d').drawImage(img, 0, 0); };
  const hit = imgCache.get(v.url); if (hit) draw(hit); else loadImage(v.url).then(img => { imgCache.set(v.url, img); draw(img); }).catch(() => {});
  return true;
}
function planCanvas(w) {
  if (!planImg && renderer) return renderPlanImage(w);
  const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * planImg.height / planImg.width); c.getContext('2d').drawImage(planImg, 0, 0, c.width, c.height); return c;
}
// used once by tools to (re)generate assets/views_data.js from the current layout
function exportViews() {
  avatar.visible = false;
  const views = {};
  for (const c of state.cams) { const cv = document.createElement('canvas'); drawFeed(c, cv, 400); views[poseKey(c)] = cv.toDataURL('image/jpeg', 0.75); }
  avatar.visible = true; invalidate();
  return { plan: renderPlanImage(1600).toDataURL('image/jpeg', 0.85), views };
}

// ------------------------------------------------------------------ labels
// a tag hides when its camera is behind a wall (checked a few cameras per frame against the collision mesh)
const occRay = new THREE.Ray(); let occNext = 0;
function updateOcclusion() {
  const n = state.cams.length; if (!n || !collider) return;
  for (let k = 0; k < n; k++) {
    const c = state.cams[occNext++ % n];
    const d = c.pos.clone().sub(mainCam.position), L = d.length();
    occRay.origin.copy(mainCam.position); occRay.direction.copy(d.divideScalar(L || 1));
    const h = state.mode === 'overview' ? null : collider.raycastFirst(occRay, THREE.DoubleSide);
    c.hidden = !!(h && h.distance < L - 0.4);
  }
}
const rackLabel = document.createElement('div'); rackLabel.className = 'net-label rack'; rackLabel.textContent = 'Rack';
function placeNetLabel(el, x, y, z, txt, color, r) {
  const s = new THREE.Vector3(x, y, z), dist = mainCam.position.distanceTo(s);
  let hidden = state.mode === 'through' || (state.mode !== 'overview' && dist > 45);
  if (!hidden && state.mode !== 'overview' && collider) {   // walking: a wall in between hides the tag
    occRay.origin.copy(mainCam.position); occRay.direction.copy(s).sub(mainCam.position).divideScalar(dist || 1);
    const h = collider.raycastFirst(occRay, THREE.DoubleSide); hidden = !!(h && h.distance < dist - 0.6);
  }
  s.project(mainCam);
  if (hidden || s.z > 1 || s.z < -1) { el.style.display = 'none'; return; }
  el.style.display = ''; if (el.textContent !== txt) el.textContent = txt; el.style.borderColor = color;
  el.style.transform = `translate(${(s.x + 1) / 2 * r.width}px, ${(1 - s.y) / 2 * r.height}px) translate(-50%, -100%)`;
}
function updateLabels() {
  updateOcclusion();
  { const r = viewRect(); if (!rackLabel.parentNode) { $('#labels').appendChild(rackLabel); rackLabel.addEventListener('click', e => { e.stopPropagation(); net.sel = -1; rackDirty = true; }); }
    placeNetLabel(rackLabel, rack.pos.x, 2.2, rack.pos.z, 'Rack · core switch + server', '#ecbf84', r);
    net.switches.forEach((s, j) => { placeNetLabel(s.label, s.pos.x, SW_H + 0.45, s.pos.z, `${swName(j)} · ${s.n || 0}/${net.ports}`, swColor(j), r); s.label.classList.toggle('sel', net.sel === j); }); }
  const r = viewRect();
  for (const c of state.cams) {
    const s = c.pos.clone(); s.y += 0.35; s.project(mainCam);
    const behind = s.z > 1 || s.z < -1 || state.mode === 'through' && throughCam === c;
    const dist = mainCam.position.distanceTo(c.pos);
    // keep the view readable with many cameras: nearby tags while walking, only the selected one from above
    const far = state.selected !== c && (state.mode === 'overview' || dist > 30 || c.hidden) || !inPhase(c);
    if (behind || far) { c.label.style.display = 'none'; continue; }
    c.label.style.display = '';
    c.label.style.transform = `translate(${(s.x + 1) / 2 * r.width}px, ${(1 - s.y) / 2 * r.height}px) translate(-50%, -100%)`;
    c.label.style.opacity = state.selected === c ? 1 : clamp(1.3 - dist / 30, 0.35, 1);
  }
}

// ------------------------------------------------------------------ draw on demand
// Nothing is drawn while nothing changes: invalidate() marks the 3D view (or the 2D plan) for one redraw.
let viewVersion = 1, drawnVersion = 0;
const lastPose = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion() };
function invalidate() { viewVersion++; if (PLAN_ONLY) schedulePlan(); }
// the avatar shows on camera screens: when you move, redraw the screens that can see you (and those that just stopped)
const avatarAt = new THREE.Vector3(1e9, 0, 0);
function camSees(c, p) {
  const d = p.clone().sub(c.cam.position), L = d.length(); if (L > c.range + 2) return false;
  const f = new THREE.Vector3(); c.cam.getWorldDirection(f);
  return d.dot(f) / (L || 1) > Math.cos(Math.min(85, Math.max(c.hfov, c.cam.fov) / 2 + 12) * DEG);
}
function avatarFeeds() {
  if (avatarAt.distanceToSquared(avatar.position) < 0.0025) return;
  avatarAt.copy(avatar.position);
  const head = avatar.position.clone().setY(1.0);
  for (const c of state.cams) { const s = camSees(c, head); if (s || c.sawAvatar) c.dirty = Math.max(c.dirty, 1); c.sawAvatar = s; }
  if (state.mode === 'overview' || state.mode === 'through') invalidate();
}

// ------------------------------------------------------------------ main render loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, quality = 1, frameNo = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  updateNavigation(dt); updateAvatar(dt); avatarFeeds();
  if (rackDirty) updateRack();
  if (coverDirty) updateCover();
  if (dotsDirty) { updateDots(); invalidate(); }
  const W = window.innerWidth, H = window.innerHeight, v = viewRect();
  const moved = mainCam.position.distanceToSquared(lastPose.p) > 1e-8 || Math.abs(mainCam.quaternion.dot(lastPose.q)) < 0.9999999;
  const viewDue = moved || drawnVersion !== viewVersion;
  // camera screens first: their scratch drawing is covered by the main view
  frameNo++;
  const fed = renderFeeds(SOFT ? 1 : 2);
  if (!viewDue && !fed) return;
  mainCam.aspect = v.width / v.height;
  if (state.mode === 'through' && throughCam) { mainCam.fov = vfovFromH(throughCam.hfov, mainCam.aspect); mainCam.layers.disable(LAYER_GIZMO); }
  else { mainCam.fov = state.walkFov; mainCam.layers.enable(LAYER_GIZMO); }
  mainCam.updateProjectionMatrix();
  renderer.setViewport(v.left, H - v.bottom, v.width, v.height); renderer.setScissor(v.left, H - v.bottom, v.width, v.height); renderer.setScissorTest(true);
  renderer.setClearColor(0x161311, 1); renderer.clear();
  renderer.render(scene, mainCam);
  renderer.setScissorTest(false);
  lastPose.p.copy(mainCam.position); lastPose.q.copy(mainCam.quaternion); drawnVersion = viewVersion;
  updateLabels(); drawMinimap();
}

const pad2 = n => String(n).padStart(2, '0');
function stamp() { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}  ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; }
function updateHud() {
  const p = state.mode === 'through' && throughCam ? throughCam.pos : (state.mode === 'overview' ? orbit.target : player.pos);
  const b = state.mode === 'through' && throughCam ? throughCam.bearing() : (((90 - (state.mode === 'overview' ? (-orbit.theta / DEG + 180) : player.yaw / DEG)) % 360) + 360) % 360;

}

// ------------------------------------------------------------------ toolbar actions
function applyRoofs() {
  if (state.showRoofs) mainCam.layers.enable(LAYER_ROOF); else mainCam.layers.disable(LAYER_ROOF);
  $('#btnRoofs').classList.toggle('active', state.showRoofs);
  invalidate();
}
function download(name, data, type) {
  const a = document.createElement('a'); a.href = typeof data === 'string' && data.startsWith('data:') ? data : URL.createObjectURL(new Blob([data], { type }));
  a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { a.remove(); }, 100);
}
function scheduleRows() {
  return state.cams.map(c => ({ ID: `CAM-${pad2(c.id)}`, Name: c.name, Type: c.type, Mount: c.mount, E_m: c.pos.x.toFixed(2), N_m: (-c.pos.z).toFixed(2), Height_m: c.pos.y.toFixed(2), Bearing_deg: c.bearing().toFixed(0), Tilt_deg: c.tilt.toFixed(0), HFOV_deg: c.hfov.toFixed(0), Lens_mm: lensMM(c.hfov).toFixed(1), Range_m: c.range, Switch: net.switches[c.sw] ? swName(c.sw) : '—', Cable_m: Math.round(cableRun(c)) }));
}
// ---- editable layout: one spreadsheet row per camera plus one for the rack; edit it (e.g. in Excel) and import it back
// Coordinates in metres from the site centre: East, North, Height. Pan is the compass bearing the camera faces.
const LAYOUT_COLS = ['ID', 'Name', 'Kind', 'Mount', 'Type', 'East_m', 'North_m', 'Height_m', 'Pan_bearing_deg', 'Tilt_down_deg', 'Field_of_view_deg', 'Range_m', 'Lens_mm', 'Cable_m', 'Switch'];
function exportLayout() {
  const rows = state.cams.map(c => [c.id, c.name, c.box ? 'box' : 'area', c.mount, c.type, c.pos.x.toFixed(3), (-c.pos.z).toFixed(3), c.pos.y.toFixed(3),
    c.bearing().toFixed(2), c.tilt.toFixed(2), c.hfov.toFixed(1), c.range, lensMM(c.hfov).toFixed(1), Math.round(cableRun(c)), swLabel(c)]);
  const brg = y => (((90 - y) % 360 + 360) % 360).toFixed(0);
  net.switches.forEach((s, j) => rows.push(['', swName(j), 'switch', 'wall', `${net.ports}-port PoE`, s.pos.x.toFixed(3), (-s.pos.z).toFixed(3), SW_H.toFixed(2), brg(s.yaw), '', '', '', '', Math.round(s.uplink || 0), s.room]));
  rows.push(['', 'Network rack (core switch + server)', 'rack', '', '', rack.pos.x.toFixed(3), (-rack.pos.z).toFixed(3), '', brg(rack.yaw), '', '', '', '', '', rack.room]);
  const esc = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v;
  const csv = '\ufeff' + [LAYOUT_COLS.join(','), ...rows.map(r => r.map(esc).join(','))].join('\r\n');   // BOM: Excel reads the names right
  download(`AlAinStud_camera_layout_${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv');
  toast(`Exported ${state.cams.length} cameras, ${net.switches.length} switches and the rack · edit the file and use ⋯ → Import edited file`);
}
function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^\ufeff/, '');
  const sep = (text.split(/\r?\n/)[0].match(/;/g) || []).length > (text.split(/\r?\n/)[0].match(/,/g) || []).length ? ';' : ',';   // Excel in some regions saves with ;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some(v => v.trim() !== '')) rows.push(row); row = []; }
    else cell += ch;
  }
  row.push(cell); if (row.some(v => v.trim() !== '')) rows.push(row);
  return rows;
}
function applyLayout(list, rackRow, skipped, swRows = [], ports) {
  state.cams.slice().forEach(c => c.dispose()); state.cams = []; state.selected = null; state.nextId = 1;
  list.forEach(o => addCam(o, false));
  if ([8, 16, 24, 48].includes(ports)) net.ports = ports;
  rack.pinned = !!rackRow; if (rackRow) placeRack(rackRow.x, rackRow.z, rackRow.yaw, null);
  // switches from the file stay where the file puts them; without any, they are placed for the least cable
  if (swRows.length) { while (net.switches.length) removeSwitch(); swRows.forEach(o => makeSwitch({ ...o, room: roomOfSpot(o.x, o.z), pinned: true })); if (!rackRow) optimizeNet(); }
  else optimizeNet();
  updateRack(); updateCount(); applyFilter(); { const f = state.cams.find(inPhase); if (f) selectCam(f, false); }; save();
  toast(`Imported ${list.length} cameras${swRows.length ? `, ${swRows.length} switches` : ''}${rackRow ? ' and the rack' : ''}${skipped ? ` · ${skipped} rows skipped (missing numbers)` : ''}`);
}
function importLayout(file) {
  const fr = new FileReader();
  fr.onload = () => {
    const text = String(fr.result);
    try {
      if (text.trim().startsWith('{')) {          // a layout saved by an earlier version
        const d = JSON.parse(text); const list = d.cameras || d.cams; if (!Array.isArray(list)) throw new Error('no cameras');
        const rk = d.rack && Array.isArray(d.rack.pos) ? { x: d.rack.pos[0], z: d.rack.pos[2], yaw: d.rack.yaw ?? 0 } : null;
        return applyLayout(list.map(o => ({ id: o.id, name: o.name, box: !!o.box, type: o.type, mount: o.mount, pos: o.pos, yaw: o.yaw, tilt: o.tilt, hfov: o.hfov, range: o.range })), rk, 0);
      }
      const rows = parseCSV(text); if (rows.length < 2) throw new Error('empty');
      const head = rows[0].map(h => h.trim().toLowerCase());
      const col = name => head.indexOf(name.toLowerCase());
      const num = (r, name) => { const i = col(name); if (i < 0) return NaN; return parseFloat(String(r[i]).replace(',', '.')); };
      const txt = (r, name) => { const i = col(name); return i < 0 ? '' : String(r[i] || '').trim(); };
      if (col('East_m') < 0 || col('North_m') < 0) throw new Error('no position columns');
      const list = [], swRows = []; let rackRow = null, skipped = 0, ports;
      for (const r of rows.slice(1)) {
        const kind = txt(r, 'Kind').toLowerCase(), x = num(r, 'East_m'), z = -num(r, 'North_m');
        if (!isFinite(x) || !isFinite(z)) { skipped++; continue; }
        const pan = num(r, 'Pan_bearing_deg');
        if (kind === 'rack') { rackRow = { x, z, yaw: isFinite(pan) ? wrap180(90 - pan) : rack.yaw }; continue; }
        if (kind === 'switch') { swRows.push({ x, z, yaw: isFinite(pan) ? wrap180(90 - pan) : 0 }); ports = parseInt(txt(r, 'Type'), 10) || ports; continue; }
        const h = num(r, 'Height_m'), tilt = num(r, 'Tilt_down_deg'), fov = num(r, 'Field_of_view_deg'), range = num(r, 'Range_m'), id = parseInt(txt(r, 'ID'), 10);
        const mount = ['wall', 'ceiling', 'pole'].includes(txt(r, 'Mount').toLowerCase()) ? txt(r, 'Mount').toLowerCase() : 'wall';
        const type = ['bullet', 'dome'].includes(txt(r, 'Type').toLowerCase()) ? txt(r, 'Type').toLowerCase() : (mount === 'ceiling' ? 'dome' : 'bullet');
        list.push({ id: isFinite(id) ? id : undefined, name: txt(r, 'Name') || undefined, box: kind === 'box', mount, type,
          pos: [x, isFinite(h) ? clamp(h, 0.5, 12) : state.mountHeight, z], yaw: isFinite(pan) ? wrap180(90 - pan) : 0,
          tilt: isFinite(tilt) ? clamp(tilt, -15, 90) : 25, hfov: isFinite(fov) ? clamp(fov, 20, 120) : 90, range: isFinite(range) ? range : (kind === 'box' ? 6 : 18) });
      }
      if (!list.length) throw new Error('no cameras');
      // keep IDs unique: anything clashing or missing gets the next free number
      const used = new Set(); let next = 1;
      for (const o of list) { if (o.id === undefined || used.has(o.id)) { while (used.has(next)) next++; o.id = next; } used.add(o.id); }
      applyLayout(list, rackRow, skipped, swRows.slice(0, SW_COLORS.length), ports);
    } catch (err) { toast('That file is not a camera layout (expected the file from Export)'); }
  };
  fr.readAsText(file);
}
function snapshot(cam, w = 640) {
  const v = viewFor(cam); if (v) return v.url;
  if (PLAN_ONLY) return null;
  const h = Math.round(w / FEED_ASPECT); const rt = new THREE.WebGLRenderTarget(w, h, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  renderer.setRenderTarget(rt); renderer.setScissorTest(false); renderer.clear(); renderer.render(scene, cam.cam);
  const buf = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(rt, 0, 0, w, h, buf); renderer.setRenderTarget(null); rt.dispose();
  const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d'); const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) img.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  ctx.putImageData(img, 0, 0);
  ctx.font = '600 15px Inter, system-ui, sans-serif'; ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, w, 26);
  ctx.fillStyle = '#fff'; ctx.fillText(`CAM-${pad2(cam.id)}  ${cam.name}`, 10, 18); ctx.textAlign = 'right'; ctx.fillText(stamp(), w - 10, 18);
  return c.toDataURL('image/jpeg', 0.9);
}
function openReport() {
  if (!state.cams.length) return toast('Add at least one camera first');
  const plan = planCanvas(1600); const ctx = plan.getContext('2d');
  updateRack();
  drawCamsOnPlan(ctx, plan.width, plan.height, { labels: true, dot: 7, lw: 2, font: 18, cables: true, allCones: true });
  drawRackOnPlan(ctx, plan.width, plan.height, 2.4);
  const planURL = plan.toDataURL('image/jpeg', 0.9);
  const rows = scheduleRows(); const head = Object.keys(rows[0]);
  const shots = state.cams.map(c => ({ c, url: snapshot(c) }));
  const esc = s => String(s).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Al Ain Stud — CCTV camera locations</title>
  <style>body{font:14px/1.45 Inter,system-ui,Segoe UI,sans-serif;color:#201a15;margin:32px auto;max-width:1100px;padding:0 24px}
  h1{font-size:24px;margin:0}h2{font-size:17px;margin:28px 0 10px;border-bottom:2px solid #c59b63;padding-bottom:4px}
  .sub{color:#475569;margin-top:4px}img.plan{width:100%;border:1px solid #d2c4b5;border-radius:6px}
  table{border-collapse:collapse;width:100%;font-size:12.5px}th,td{border:1px solid #d2c4b5;padding:5px 7px;text-align:left}th{background:#f1f5f9}
  .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid figure{margin:0}.grid img{width:100%;border-radius:6px;border:1px solid #d2c4b5}
  figcaption{font-size:12px;color:#334155;margin-top:4px}.btn{position:fixed;top:16px;right:16px;background:#c59b63;color:#fff;border:0;border-radius:6px;padding:8px 14px;font-weight:600;cursor:pointer}
  @media print{.btn{display:none}body{margin:0}h2{break-after:avoid}figure{break-inside:avoid}}</style></head><body>
  <button class="btn" onclick="print()">Print / Save PDF</button>
  <h1>Al Ain Stud — CCTV camera location plan</h1><div class="sub">Prepared ${esc(new Date().toLocaleString())} · ${state.cams.length} cameras · coordinates in metres (E = east, N = north from site centre; bearing measured clockwise from north)</div>
  <h2>Site plan</h2><img class="plan" src="${planURL}">
  <h2>Network</h2><p><b>Rack: ${esc(rack.room)}</b> · E ${rack.pos.x.toFixed(1)} m, N ${(-rack.pos.z).toFixed(1)} m (gold square on the plan) · core switch and server.</p>
  <p>${direct() ? `No PoE switches: every camera is cabled straight to the server in the rack (${net.ports} ports).` : `${net.switches.length} PoE switches (${net.ports} ports each) on walls at ${SW_H} m, coloured squares on the plan. Each camera is cabled to the switch of its colour; each switch has one uplink to the core switch (dashed).`}</p>
  <table><thead><tr><th>Switch</th><th>Where</th><th>E m</th><th>N m</th><th>Cameras / ports</th><th>Camera cable</th><th>Longest camera run</th><th>Uplink to rack</th></tr></thead><tbody>${net.switches.map((s, j) => `<tr><td><span style="display:inline-block;width:10px;height:10px;background:${swColor(j)};border:1px solid #161311;margin-right:5px"></span><b>${swName(j)}</b></td><td>${esc(s.room)}</td><td>${s.pos.x.toFixed(1)}</td><td>${(-s.pos.z).toFixed(1)}</td><td>${s.n} / ${net.ports}</td><td>${fmtM(s.drop)}</td><td>${fmtM(s.longest)}</td><td>${fmtM(s.uplink)} ${s.fibre ? 'fibre' : 'Cat6'}</td></tr>`).join('')}</tbody></table>
  <p>Cable: about <b>${fmtM(rack.cat6)} of Cat6</b> (${rack.boxes} boxes of ${BOX_M} m): ${fmtM(rack.drop)} from cameras to switches and ${fmtM(rack.upCat)} of switch uplinks${rack.upFib ? `, plus <b>${fmtM(rack.upFib)} of fibre</b> for uplinks over ${MAX_RUN} m` : ''}. Longest camera run ${fmtM(rack.longest)}${rack.over ? `; <b>${rack.over} runs are over ${MAX_RUN} m and need a PoE extender</b> (red on the plan)` : ` (all within ${MAX_RUN} m)`}${rack.noPort ? `; <b>${rack.noPort} cameras have no free switch port</b>` : ''}. Runs are estimated along the roof space at ${TRAY_H} m plus ${SLACK} m slack each. Estimated power: about ${rack.eq.watts} W (cameras on PoE, switches, core switch, server).</p>
  <h2>Camera schedule</h2><table><thead><tr>${head.map(h => `<th>${esc(h.replace(/_/g, ' '))}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${head.map(h => `<td>${esc(r[h])}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <h2>Camera views</h2><div class="grid">${shots.map(s => `<figure>${s.url ? `<img src="${s.url}">` : '<div style="aspect-ratio:16/9;border:1px dashed #d2c4b5;border-radius:6px;display:grid;place-items:center;color:#766a5e">No picture (view changed)</div>'}<figcaption><b>CAM-${pad2(s.c.id)}</b> ${esc(s.c.name)} — ${s.c.type}, ${s.c.mount} mount, ${s.c.pos.y.toFixed(1)} m high, bearing ${s.c.bearing().toFixed(0)}°, tilt ${s.c.tilt.toFixed(0)}°, ${s.c.hfov.toFixed(0)}° (${lensMM(s.c.hfov).toFixed(1)} mm)</figcaption></figure>`).join('')}</div>
  </body></html>`;
  const w = window.open('', '_blank');
  if (w) { w.document.open(); w.document.write(html); w.document.close(); }
  else download(`AlAinStud_CCTV_report_${new Date().toISOString().slice(0, 10)}.html`, html, 'text/html');
}

function closeMenu() { const mn = $('#menu'); if (mn) mn.hidden = true; }

// ------------------------------------------------------------------ toast / loading
let toastT = null;
function toast(msg) { if (!msg) return; const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function setLoad(p, msg) { $('#loadBar').style.width = p + '%'; if (msg) $('#loadMsg').textContent = msg; }

const ICON = {
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',
  move: '<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
};

// ------------------------------------------------------------------ boot
function onResize() { if (renderer) renderer.setSize(window.innerWidth, window.innerHeight, false); state.cams.forEach(c => c.dirty = Math.max(c.dirty, 1)); invalidate(); }
async function boot() {
  try {
    setLoad(4, 'Loading pictures…');
    await loadScript('assets/views_data.js'); VIEWS = window.HCS_VIEWS || null;
    await loadScript('assets/coverage_data.js'); COVER = window.HCS_COVERAGE || null;
    if (VIEWS?.plan) planImg = await loadImage(VIEWS.plan).catch(() => null);
    if (PLAN_ONLY) {
      document.body.classList.add('plan-mode'); setLoad(70, 'Preparing the plan…');
    } else {
      setLoad(6, 'Loading model…');
      if (!(await loadScript('assets/stable_data.js'))) throw new Error('the model file could not be loaded');
      await loadModel();
      mmBase = planImg || renderPlanImage(600);
    }
    setLoad(92, 'Placing cameras…');
    const saved = loadSaved();
    (saved ? saved.cams : DEFAULT_CAMS).forEach(o => addCam(o, false));
    if (saved?.nextId) state.nextId = Math.max(state.nextId, saved.nextId);
    applyRackJSON(saved?.rack); updateRack();
    ensurePhasePlan();
    { const f = state.cams.find(inPhase); if (f) selectCam(f, false); };
    if (PLAN_ONLY) bindPlanView(); else { bindViewInput(); bindPad(); bindMinimap(); }
    $$('.seg button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    $('#btnAdd').addEventListener('click', () => state.placing ? stopPlacing() : startPlacing({ kind: 'new' }));
    $('#btnCov').addEventListener('click', () => { state.showCoverage = !state.showCoverage; $('#btnCov').classList.toggle('active', state.showCoverage); state.cams.forEach(c => c.syncVisibility()); coverDirty = true; invalidate(); });
    $('#btnRoofs').addEventListener('click', () => { state.showRoofs = !state.showRoofs; applyRoofs(); });
    $('#btnCables').addEventListener('click', () => { if (state.showCables) net.sel = -1; setCables(!state.showCables); rackDirty = true; });
    // the Network card folds down to its cable total, leaving room for the camera list (remembered in this browser)
    const netOpen = open => { $('#rackCard').classList.toggle('collapsed', !open); $('#netToggle').setAttribute('aria-expanded', open); try { localStorage.setItem('hcs_alain_net_open', open ? '1' : '0'); } catch (e) { } };
    netOpen(localStorage.getItem('hcs_alain_net_open') !== '0');
    $('#netToggle').addEventListener('click', () => netOpen($('#rackCard').classList.contains('collapsed')));
    $('#netBest').addEventListener('click', () => { const before = rack.cat6; optimizeNet(); updateRack(); save(); toast(`Best layout · Cat6 ≈ ${fmtM(rack.cat6)}${before > rack.cat6 + 1 ? ` (${fmtM(before - rack.cat6)} less)` : ''}${net.switches.some(s => s.pinned) || rack.pinned ? ' · pinned ones stayed' : ''}`); });
    $('#rackMove').addEventListener('click', () => state.placing ? stopPlacing() : startPlacing({ kind: 'rack' }));
    $('#rackGo').addEventListener('click', goToRack);
    $('#rackPin').addEventListener('click', () => { rack.pinned = !rack.pinned; renderNetPanel(); save(); toast(rack.pinned ? 'Rack pinned: Best layout keeps it here' : 'Rack free: Best layout may move it'); });
    $('#swMinus').addEventListener('click', () => { setSwitchCount(net.switches.length - 1); updateRack(); save(); toast(`${net.switches.length} switches · Cat6 ≈ ${fmtM(rack.cat6)}`); });
    $('#swPlus').addEventListener('click', () => { setSwitchCount(net.switches.length + 1); updateRack(); save(); toast(`${net.switches.length} switches · Cat6 ≈ ${fmtM(rack.cat6)}`); });
    $('#swPorts').addEventListener('change', e => { net.ports = +e.target.value; rackDirty = true; updateRack(); save(); });
    $('#swList').addEventListener('click', e => {
      const row = e.target.closest('.nrow'); if (!row) return; const j = +row.dataset.sw, s = net.switches[j], a = e.target.closest('button')?.dataset.a;
      if (a === 'pin') { s.pinned = !s.pinned; renderNetPanel(); save(); toast(s.pinned ? `${swName(j)} pinned: Best layout keeps it here` : `${swName(j)} free: Best layout may move it`); }
      else if (a === 'move') state.placing ? stopPlacing() : startPlacing({ kind: 'switch', j });
      else if (a === 'go') { if (!PLAN_ONLY) goTo(s.pos, s.yaw, 2.4); }
      else selectSwitch(j);
    });
    $$('#phaseBar button').forEach(b => b.addEventListener('click', () => setPhase(+b.dataset.p)));
    $$('#phaseView button').forEach(b => b.addEventListener('click', () => { phaseNewOnly = b.dataset.v === 'new'; applyFilter(); feedList.scrollTop = 0; }));
    $$('#camFilter button').forEach(b => b.addEventListener('click', () => { camFilter = b.dataset.f; applyFilter(); feedList.scrollTop = 0; }));
    $('#areaN').max = PLAN_AREA.length;
    $('#areaMinus').addEventListener('click', () => setAreaCount(+$('#areaN').value - 1));
    $('#areaPlus').addEventListener('click', () => setAreaCount(+$('#areaN').value + 1));
    $('#areaN').addEventListener('change', () => setAreaCount($('#areaN').value, true));
    $('#areaN').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
    $('#btnMenu').addEventListener('click', e => { e.stopPropagation(); $('#menu').hidden = !$('#menu').hidden; });
    $('#menu').addEventListener('click', e => { if (e.target.closest('button') && !e.target.closest('#btnReset')) closeMenu(); });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('#menu, #btnMenu')) closeMenu(); });
    $('#btnExport').addEventListener('click', exportLayout);
    $('#btnReport').addEventListener('click', openReport);
    $('#btnImport').addEventListener('click', () => $('#fileIn').click());
    $('#fileIn').addEventListener('change', e => { if (e.target.files[0]) importLayout(e.target.files[0]); e.target.value = ''; });
    $('#btnHelp').addEventListener('click', () => $('#help').hidden = !$('#help').hidden);
    $('#help').addEventListener('click', e => { if (e.target.id === 'help' || e.target.closest('.close')) $('#help').hidden = true; });
    $('#throughExit').addEventListener('click', () => toggleThrough(null));
    $('#btnReset').addEventListener('click', () => {
      const rb = $('#btnReset');
      if (!rb.classList.contains('confirm')) { rb.classList.add('confirm'); rb.textContent = 'Click again to confirm'; setTimeout(() => { rb.classList.remove('confirm'); rb.textContent = 'Start over'; }, 2500); return; }
      rb.classList.remove('confirm'); rb.textContent = 'Start over'; closeMenu();
      state.cams.slice().forEach(c => c.dispose()); state.cams = []; state.nextId = 1; state.selected = null; DEFAULT_CAMS.forEach(o => addCam(o, false)); applyRackJSON(null); updateCount(); save(); toast('Reset to default cameras');
    });
    window.addEventListener('resize', onResize);
    updateCount();
    setLoad(100, 'Ready');
    setTimeout(() => $('#loader').classList.add('done'), 250);
    if (PLAN_ONLY) {
      showPlanNote(); schedulePlan();
    } else {
      applyRoofs(); setMode('walk');
      walkPose(mainCam.position, mainCam.quaternion);
      requestAnimationFrame(t => { last = t; frame(t); });
    }
    window.__app = { state, player, net, rack, optimizeNet, updateRack, addCam, setMode, startPlacing, scene, renderer, openReport, exportViews, exportLayout, setAreaCount, maxArea: PLAN_AREA.length, coverOf, liveCover, soft: SOFT, planOnly: PLAN_ONLY,
      planPoint: id => { const c = state.cams.find(k => k.id === id), r = $('#plan2d').getBoundingClientRect(), [x, y] = w2m(c.pos.x, c.pos.z, planImg.width, planImg.height); return [r.left + planView.x + x * planView.s, r.top + planView.y + y * planView.s]; } };
  } catch (err) {
    console.error(err);
    $('#loadMsg').textContent = 'Could not start: ' + err.message;
    $('#loader').classList.add('error');
  }
}
boot();

// ------------------------------------------------------------------ 2D plan mode (no 3D graphics)
const planView = { s: 1, x: 0, y: 0, fitted: false };
let planQueued = false;
// why there is no 3D, in plain words, with what to do about it
function showPlanNote() {
  const blocked = /blocked|context loss|lost/i.test(glWhy);
  $('#planWhy').textContent = blocked
    ? 'Edge has blocked 3D graphics for this page after earlier graphics resets. Close every Edge window and open the planner again to get the 3D view back.'
    : 'This browser is not giving the page 3D graphics' + (glWhy ? ` (${glWhy.replace(/\.$/, '')})` : '') + '. Close every browser window and open the planner again. If this still shows, turn on Settings → System → "Use graphics acceleration when available" and restart the browser.';
  $('#planNote').hidden = false;
}
function schedulePlan() { if (!PLAN_ONLY || planQueued) return; planQueued = true; requestAnimationFrame(() => { planQueued = false; drawPlan2D(); }); }
function planFit() {
  const r = $('#plan2d').getBoundingClientRect(); if (!planImg || !r.width) return;
  planView.s = Math.min(r.width / planImg.width, r.height / planImg.height) * 0.96;
  planView.x = (r.width - planImg.width * planView.s) / 2; planView.y = (r.height - planImg.height * planView.s) / 2; planView.fitted = true;
}
function drawPlan2D() {
  const cv = $('#plan2d'), r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
  const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#161311'; g.fillRect(0, 0, cv.width, cv.height);
  if (!planImg) { g.fillStyle = '#a39686'; g.font = `${14 * dpr}px Segoe UI, sans-serif`; g.fillText('Plan picture missing (assets/views_data.js)', 20 * dpr, 30 * dpr); return; }
  if (!planView.fitted) planFit();
  const k = 1 / planView.s, W = planImg.width, H = planImg.height;
  g.setTransform(dpr * planView.s, 0, 0, dpr * planView.s, dpr * planView.x, dpr * planView.y);
  g.drawImage(planImg, 0, 0);
  drawCamsOnPlan(g, W, H, { dot: 4 * k, lw: 1.2 * k, cables: state.showCables });
  drawRackOnPlan(g, W, H, 1.4 * k);
  const c = state.selected;
  if (c) { const [x, y] = w2m(c.pos.x, c.pos.z, W, H); g.font = `600 ${13 * k}px Segoe UI, sans-serif`; g.lineWidth = 3 * k; g.strokeStyle = 'rgba(22,19,17,0.9)'; g.fillStyle = '#ecbf84'; g.strokeText(c.name, x + 8 * k, y - 8 * k); g.fillText(c.name, x + 8 * k, y - 8 * k); }
}
function planToWorld(clientX, clientY) {
  const r = $('#plan2d').getBoundingClientRect();
  const px = (clientX - r.left - planView.x) / planView.s, py = (clientY - r.top - planView.y) / planView.s;
  return { x: MM.minX + px / planImg.width * (MM.maxX - MM.minX), z: MM.minZ + py / planImg.height * (MM.maxZ - MM.minZ) };
}
function bindPlanView() {
  const cv = $('#plan2d'); let drag = null;
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.moved > 4) { planView.x += dx; planView.y += dy; cv.classList.add('grab'); schedulePlan(); }
  });
  cv.addEventListener('pointerup', e => {
    const click = drag && drag.moved <= 4; drag = null; cv.classList.remove('grab');
    if (!click || !planImg) return;
    const w = planToWorld(e.clientX, e.clientY), p = state.placing;
    if (p) {
      if (p.kind === 'new') { const cam = addCam({ pos: [w.x, state.mountHeight, w.z], mount: 'wall', type: 'bullet', yaw: 0, tilt: 25, hfov: 90, range: 18 }); toast(`${cam.name} added · use Point at to aim it`); if (!e.shiftKey) stopPlacing(); }
      else if (p.kind === 'move') { p.cam.pos.x = w.x; p.cam.pos.z = w.z; p.cam.update(); save(); stopPlacing(); toast(`${p.cam.name} moved`); }
      else if (p.kind === 'aim') { p.cam.yaw = Math.atan2(-(w.z - p.cam.pos.z), w.x - p.cam.pos.x) / DEG; p.cam.update(); save(); stopPlacing(); toast(`${p.cam.name} aimed`); }
      else if (p.kind === 'rack') { const room = roomAt(w.x, w.z); if (room) { const a = againstWall(room, w.x, w.z); placeRack(a.x, a.z, a.yaw, a.room); } else placeRack(w.x, w.z, rack.yaw); rack.pinned = true; updateRack(); save(); stopPlacing(); toast(`Rack moved and pinned · Cat6 ≈ ${fmtM(rack.cat6)}`); }
      else if (p.kind === 'switch') { const s = net.switches[p.j]; setSwitch(s, nearestSpot(w.x, w.z, 3) || { x: w.x, z: w.z }); s.pinned = true; updateRack(); save(); stopPlacing(); toast(`${swName(p.j)} moved to ${s.room} and pinned · Cat6 ≈ ${fmtM(rack.cat6)}`); }
      return;
    }
    // select the nearest camera within 14 px
    const r = cv.getBoundingClientRect(); let best = null, bd = 14;
    for (const c of state.cams) {
      const [x, y] = w2m(c.pos.x, c.pos.z, planImg.width, planImg.height);
      const d = Math.hypot(r.left + planView.x + x * planView.s - e.clientX, r.top + planView.y + y * planView.s - e.clientY);
      if (d < bd) { bd = d; best = c; }
    }
    if (best) selectCam(best, true);
  });
  cv.addEventListener('wheel', e => {
    e.preventDefault(); const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    const f = Math.exp(-Math.sign(e.deltaY) * 0.15), s = clamp(planView.s * f, 0.2, 12);
    planView.x = mx - (mx - planView.x) * s / planView.s; planView.y = my - (my - planView.y) * s / planView.s; planView.s = s; schedulePlan();
  }, { passive: false });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') { if (state.placing) stopPlacing(); else if (!$('#help').hidden) $('#help').hidden = true; else closeMenu(); } });
}

