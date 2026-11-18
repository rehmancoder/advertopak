// Downloads Adverto's own logo and photo from the current WordPress site into
// /public/brand, so the new site doesn't depend on the old one.
// Runs automatically before `npm run dev` and `npm run build`; skips files
// that already exist and never fails the build if the download doesn't work.
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "public", "brand");
const files = [
  {
    name: "adverto-event.jpg",
    url: "https://advertopakistan.com/wp-content/uploads/2026/07/2150063134-1024x683.jpg",
  },
];

// Client logos from Wikimedia Commons (saved to /public/clients)
const commons = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}`;
const logos = [
  { name: "pepsi.svg", url: commons("Pepsi_2023.svg") },
  { name: "allied-bank.png", url: commons("Allied_Bank_Limited_logo_(2022).png") },
];
const clientDir = join(process.cwd(), "public", "clients");
await mkdir(clientDir, { recursive: true });
for (const l of logos) files.push({ ...l, dir: clientDir });

// Project gallery photos from the current site (saved to /public/work)
const workDir = join(process.cwd(), "public", "work");
await mkdir(workDir, { recursive: true });
for (const name of [
  "g_197103530_687f3912dfbb4.jpg",
  "vvvvvvv.jpg",
  "Paragon_City_Zameen_com_7f2bf9822a.jpg",
  "33333333_401d7927a0.jpeg",
  "651530886_18105634981880691_3131956680472612105_n.webp",
  "1648189210020.jpg",
  "PACS-NAOU-Office-Atlanta-2018-001-144dpi-campaigncard.webp",
]) {
  files.push({ name, url: `https://advertopakistan.com/wp-content/uploads/2026/06/${name}`, dir: workDir });
}

await mkdir(dir, { recursive: true });

for (const f of files) {
  const out = join(f.dir ?? dir, f.name);
  try {
    await access(out);
    continue; // already downloaded
  } catch {}
  try {
    const res = await fetch(f.url, {
      signal: AbortSignal.timeout(15000),
      headers: { "User-Agent": "AdvertoWebsite/1.0 (asset fetch)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ saved ${out.replace(process.cwd() + "/", "")}`);
  } catch (e) {
    console.warn(`! could not download ${f.name} (${e.message}). The site will load the online copy instead.`);
  }
}
