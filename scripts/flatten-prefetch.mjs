// On Windows, Next.js exports prefetch files as nested folders (__next.a/b/__PAGE__.txt),
// while the browser asks for dotted names (__next.a.b.__PAGE__.txt). This evens them out.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const files = readdirSync("out", { recursive: true, withFileTypes: true }).filter((f) => f.isFile());
const emptied = new Set();
for (const file of files) {
  const path = join(file.parentPath, file.name);
  const parts = path.split(sep);
  const at = parts.findIndex((p) => p.startsWith("__next."));
  if (at === -1 || at === parts.length - 1) continue;
  const root = parts.slice(0, at).join(sep);
  renameSync(path, join(root, relative(root, path).split(sep).join(".")));
  emptied.add(join(root, parts[at]));
}
for (const dir of emptied) if (dirname(dir) !== ".") rmSync(dir, { recursive: true, force: true });
