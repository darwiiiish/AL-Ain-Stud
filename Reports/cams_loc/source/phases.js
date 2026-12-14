// Rollout in six phases: the cameras go live in waves, not all at once.
// Area cameras follow the coverage optimizer's ranking (plan.js): the first n ranked cameras are the best layout for n,
// so each phase takes the next slice of the ranking and the layout stays as good as it can be at every step.
// Box cameras go in the order of the stable: the pilot has one box in each block, then Block A, then Block B in numbered order.
// Area cameras beyond the 18 below (the area count can go up to 105) are extras and join the last phase.
import { PLAN_AREA } from './plan.js';

const AREA_SLICES = [[0, 8], [8, 10], [10, 12], [12, 14], [14, 16], [16, 18]];   // ranks 1-8, 9-10, ...
const boxes = (p, a, b, skip = []) => Array.from({ length: b - a + 1 }, (_, i) => `Box ${p}${a + i}`).filter(n => !skip.includes(n));
const BOXES = [
  ['Box A7', 'Box B23'],
  boxes('A', 1, 15, ['Box A7']),
  boxes('B', 1, 8),
  boxes('B', 9, 16),
  [...boxes('B', 17, 22), 'Box B24'],
  boxes('B', 25, 30),
];
const NOTE = [
  '2 boxes (one in each block) and the 8 area cameras that see the most of the site',
  'the rest of Block A and the next 2 area cameras',
  'boxes B1 to B8 and 2 more area cameras',
  'boxes B9 to B16 and 2 more area cameras',
  'boxes B17 to B22 and B24, and 2 more area cameras',
  'boxes B25 to B30, the last 2 area cameras and any extras',
];
const TITLE = ['Pilot', 'Block A', 'Block B · 1', 'Block B · 2', 'Block B · 3', 'Block B · 4'];

export const PHASES = BOXES.map((bx, i) => ({
  n: i + 1, title: TITLE[i], note: NOTE[i],
  names: [...bx, ...PLAN_AREA.slice(...AREA_SLICES[i]).map(c => c.name)],
}));
const BY_NAME = new Map(PHASES.flatMap(p => p.names.map(n => [n, p.n])));
export const LAST_PHASE = PHASES.length;
// 0 = not part of the rollout (a camera you added yourself)
export function phaseOf(cam) {
  const p = BY_NAME.get(cam.name);
  if (p) return p;
  return cam.box ? 0 : LAST_PHASE;
}
// ranked area cameras live by the end of each phase (index = phase; 0 = before the rollout)
export const PHASE_AREA = [0, ...AREA_SLICES.map(s => s[1])];
