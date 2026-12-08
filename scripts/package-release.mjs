// Builds a self-contained release archive of Détours: release/detours-<version>.zip.
// The build never embeds a Supabase project: the account variables are forced empty,
// then every text file of dist/ is checked before anything is packaged.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const root = path.resolve(import.meta.dirname, '..');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const name = `detours-${pkg.version}`;

const build = spawnSync('npm run build', {
  cwd: root, stdio: 'inherit', shell: true,
  env: { ...process.env, VITE_SUPABASE_URL: '', VITE_SUPABASE_PUBLISHABLE_KEY: '', VITE_ENABLE_COLLABORATION: 'false' },
});
if (build.status !== 0) { console.error('Échec du build : aucune archive créée.'); process.exit(build.status || 1); }

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full)); else out.push(full);
  }
  return out;
}
const dist = path.join(root, 'dist');
const files = (await walk(dist)).sort();

// Refuse to package a build that points at a Supabase project (for example from .env.local).
const localConfig = await readFile(path.join(root, '.env.local'), 'utf8').catch(() => '');
const localUrl = /^VITE_SUPABASE_URL=(.+)$/m.exec(localConfig)?.[1]?.trim();
const textFile = /\.(html|js|mjs|css|json|webmanifest|txt|md|svg|map)$/i;
for (const file of files) {
  if (!textFile.test(file)) continue;
  const text = await readFile(file, 'utf8');
  if (/[a-z0-9-]+\.supabase\.co/i.test(text) || (localUrl && text.includes(localUrl))) {
    console.error(`Configuration Supabase trouvée dans ${path.relative(root, file)} : archive refusée.`);
    process.exit(1);
  }
}

const readme = `Détours ${pkg.version} — carnets de voyage hors ligne
Licence : GNU AGPL v3 ou ultérieure (voir LICENSE).

Lancer l'application (Node.js installé) :
  npx serve app
puis ouvrir l'adresse affichée (par exemple http://localhost:3000).

Sans Node.js, avec Python 3 :
  python -m http.server 8080 --directory app
puis ouvrir http://localhost:8080

Ne pas ouvrir app/index.html directement (file://) : le mode hors ligne
et les modules de l'application exigent un petit serveur web.
Sur un serveur, copier le contenu de app/ derrière HTTPS.

Les carnets restent dans le navigateur de l'appareil. Cette version
n'est reliée à aucun compte en ligne. Pour la synchronisation, voir
docs/AUTO-HEBERGEMENT.md dans le dépôt source.

---

Run the app (with Node.js): npx serve app
Without Node.js (Python 3): python -m http.server 8080 --directory app
Do not open app/index.html from disk (file://). Serve app/ over HTTPS on a server.
`;

const entries = [
  { name: `${name}/LICENSE`, data: await readFile(path.join(root, 'LICENSE')) },
  { name: `${name}/LISEZMOI.txt`, data: Buffer.from(readme.replace(/\n/g, '\r\n'), 'utf8') },
  ...await Promise.all(files.map(async file => ({ name: `${name}/app/${path.relative(dist, file).split(path.sep).join('/')}`, data: await readFile(file) }))),
];

// Minimal deterministic ZIP writer (deflate, fixed timestamp 2026-01-01 00:00).
const dosTime = 0, dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;
const locals = [], centrals = [];
let offset = 0;
for (const entry of entries) {
  const nameBytes = Buffer.from(entry.name, 'utf8');
  const packed = deflateRawSync(entry.data, { level: 9 });
  const crc = crc32(entry.data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(8, 8);
  local.writeUInt16LE(dosTime, 10); local.writeUInt16LE(dosDate, 12); local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(packed.length, 18); local.writeUInt32LE(entry.data.length, 22); local.writeUInt16LE(nameBytes.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6); central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(8, 10); central.writeUInt16LE(dosTime, 12); central.writeUInt16LE(dosDate, 14); central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(packed.length, 20); central.writeUInt32LE(entry.data.length, 24); central.writeUInt16LE(nameBytes.length, 28);
  central.writeUInt32LE(offset, 42);
  locals.push(local, nameBytes, packed);
  centrals.push(central, nameBytes);
  offset += 30 + nameBytes.length + packed.length;
}
const centralSize = centrals.reduce((total, part) => total + part.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
end.writeUInt32LE(centralSize, 12); end.writeUInt32LE(offset, 16);
const zip = Buffer.concat([...locals, ...centrals, end]);

const outDir = path.join(root, 'release');
await mkdir(outDir, { recursive: true });
const zipPath = path.join(outDir, `${name}.zip`);
await writeFile(zipPath, zip);
const sha = createHash('sha256').update(zip).digest('hex');
await writeFile(`${zipPath}.sha256`, `${sha}  ${name}.zip\n`);
console.log(JSON.stringify({ archive: path.relative(root, zipPath), files: entries.length, bytes: (await stat(zipPath)).size, sha256: sha }));
