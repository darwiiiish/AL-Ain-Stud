// Rollout in six phases: cameras are switched on in waves, not all at once.
// A camera belongs to the phase that lists its name. Area cameras the plan adds beyond the ones listed
// (the area count can go up to 105) are extras and join the last phase.
export const PHASES = [
  { n: 1, title: 'Pilot', note: '2 boxes and 8 area cameras: gates and the central aisles and passage',
    names: ['Box A7', 'Box B23',
      'Site north-east 1', 'Site north-west 1', 'Site south-east 1', 'Service yard 1',
      'Block A aisle 1', 'Block B aisle E2 1', 'Block B aisle E3 1', 'Block B cross passage 1'] },
  { n: 2, title: 'Block A', note: 'the other 14 boxes of Block A and its second aisle camera',
    names: ['Box A1', 'Box A2', 'Box A3', 'Box A4', 'Box A5', 'Box A6', 'Box A8', 'Box A9', 'Box A10', 'Box A11', 'Box A12', 'Box A13', 'Box A14', 'Box A15',
      'Block A aisle 2'] },
  { n: 3, title: 'Block B west', note: 'boxes B1 to B12 and the first two courtyard paddock cameras',
    names: ['Box B1', 'Box B2', 'Box B3', 'Box B4', 'Box B5', 'Box B6', 'Box B7', 'Box B8', 'Box B9', 'Box B10', 'Box B11', 'Box B12',
      'Courtyard paddock 1', 'Courtyard paddock 2'] },
  { n: 4, title: 'Block B middle', note: 'boxes B13 to B21 and the north aisle',
    names: ['Box B13', 'Box B14', 'Box B15', 'Box B16', 'Box B17', 'Box B18', 'Box B19', 'Box B20', 'Box B21',
      'Block B north aisle'] },
  { n: 5, title: 'Block B east', note: 'boxes B22 and B24 to B30, third courtyard paddock and the east side',
    names: ['Box B22', 'Box B24', 'Box B25', 'Box B26', 'Box B27', 'Box B28', 'Box B29', 'Box B30',
      'Courtyard paddock 3', 'Site east 1'] },
  { n: 6, title: 'Training grounds', note: 'arenas, lunging ring, west side, and any extra area cameras',
    names: ['Arena 1', 'Arena 2', 'Lunging ring 1', 'Site west 1'] },
];
const BY_NAME = new Map(PHASES.flatMap(p => p.names.map(n => [n, p.n])));
export const LAST_PHASE = PHASES.length;
// 0 = not part of the rollout (a camera you added yourself)
export function phaseOf(cam) {
  const p = BY_NAME.get(cam.name);
  if (p) return p;
  return cam.box ? 0 : LAST_PHASE;
}
