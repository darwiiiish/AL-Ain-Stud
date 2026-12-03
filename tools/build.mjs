// Bundles the planner: Reports/cams_loc/source/main.js -> Reports/cams_loc/assets/app.js
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, '..', 'Reports', 'cams_loc');
await build({
  entryPoints: [path.join(site, 'source', 'main.js')],
  outfile: path.join(site, 'assets', 'app.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  nodePaths: [path.join(here, 'node_modules')],
  logLevel: 'info',
});
