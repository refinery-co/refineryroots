// Syncs blog posts from the guide repo into src/blog/ before each build.
// Keeps the site and guide repo in sync without symlinks (which Vite doesn't follow).
// Gracefully skips if ../blog doesn't exist (standalone / CI deploy context).
import { cpSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, '../blog');
const dest = join(__dirname, 'src/blog');

mkdirSync(dest, { recursive: true });

if (existsSync(src)) {
  cpSync(src, dest, { recursive: true, force: true });
  console.log('[sync-blog] synced ../blog → src/blog');
} else {
  console.log('[sync-blog] ../blog not found — skipping sync, using existing src/blog');
}
