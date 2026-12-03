// npm run bundle: Reports/cams_loc/source/main.js -> Reports/cams_loc/assets/app.js
// npm run plan:   tools/coverage/opt.js -> tools/coverage/opt.bundle.js (then open tools/coverage/index.html)
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, '..', 'Reports', 'cams_loc');
const common = { bundle: true, format: 'iife', nodePaths: [path.join(here, 'node_modules')], logLevel: 'info' };
if (process.argv[2] === 'plan') {
  await build({ ...common, entryPoints: [path.join(here, 'coverage', 'opt.js')], outfile: path.join(here, 'coverage', 'opt.bundle.js') });
} else {
  await build({ ...common, minify: true, entryPoints: [path.join(site, 'source', 'main.js')], outfile: path.join(site, 'assets', 'app.js') });
}
