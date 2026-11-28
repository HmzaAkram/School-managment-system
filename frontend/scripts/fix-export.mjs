// Runs after `next build` (npm "postbuild").
//
// The static export writes route-segment data as nested folders, e.g.
//   out/login/__next.login/__PAGE__.txt
// but the browser requests the flat, dot-joined name:
//   /login/__next.login.__PAGE__.txt
// On Hostinger (plain Apache) those requests 404 and page navigation breaks.
// This copies every nested file to its flat name next to the folder.
import { readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
if (!existsSync(OUT)) process.exit(0);

let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith('__next.')) {
      for (const file of filesUnder(p)) {
        const flat = name + '.' + relative(p, file).split(sep).join('.');
        const target = join(dir, flat);
        if (!existsSync(target)) {
          copyFileSync(file, target);
          copied++;
        }
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`fix-export: created ${copied} flat __next.*.txt files`);
