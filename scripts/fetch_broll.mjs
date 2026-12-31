import fs from "node:fs";
import path from "node:path";
import "dotenv/config";

const query = process.argv[2];
const count = Number(process.argv[3] || 3);

if (!query) {
  console.error('usage: node scripts/fetch_broll.mjs "city night" [count]');
  process.exit(1);
}

const key = process.env.PEXELS_API_KEY;
if (!key) {
  console.error("Set PEXELS_API_KEY in .env");
  process.exit(1);
}

const url = `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=portrait`;
const res = await fetch(url, { headers: { Authorization: key } });
if (!res.ok) {
  console.error("Pexels request failed:", res.status);
  process.exit(1);
}

const data = await res.json();
fs.mkdirSync("assets/broll", { recursive: true });

for (const video of data.videos) {
  const file = video.video_files
    .filter((f) => f.file_type === "video/mp4")
    .sort((a, b) => b.height - a.height)[0];
  if (!file) continue;
  const slug = query.replace(/\W+/g, "-");
  const dest = path.join("assets/broll", `${slug}-${video.id}.mp4`);
  const bin = Buffer.from(await (await fetch(file.link)).arrayBuffer());
  fs.writeFileSync(dest, bin);
  console.log("saved", dest, "by", video.user.name, video.url);
}
