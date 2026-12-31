import path from "node:path";
import { spawnSync } from "node:child_process";

const name = process.argv[2];
if (!name) {
  console.error("usage: node scripts/render.mjs <project-name>");
  process.exit(1);
}

const props = path.join("output", `${name}.props.json`);
const out = path.join("output", `${name}.mp4`);

const result = spawnSync(
  "npx",
  ["remotion", "render", "src/index.ts", "Short", out, `--props=${props}`],
  { stdio: "inherit", shell: true }
);

process.exit(result.status ?? 1);
