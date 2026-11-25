// Draft grabs: node src/films/F01/acts/act2/stills.mjs <outDir> <globalFrame> [...]  (run through slurm.sh from remotion/)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const FROM = 4959;
const [out, ...fr] = process.argv.slice(2);
const frames = fr.map(Number);
const scr = "/data/gpfs/projects/punim0406/std/cart/f01_anim_act2";
const serveUrl = await bundle({ entryPoint: path.resolve("src/films/F01/acts/act2/entry.tsx"), outDir: `${scr}/bundle-${process.env.SLURM_JOB_ID ?? Date.now()}`, symlinkPublicDir: true });
const b = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: "F01Act2", puppeteerInstance: b });
let i = 0;
const work = async () => {
  while (i < frames.length) {
    const g = frames[i++];
    try {
      await renderStill({ serveUrl, composition, frame: g - FROM, output: `${out}/g${g}.jpg`, imageFormat: "jpeg", jpegQuality: 80, scale: 0.4, puppeteerInstance: b, timeoutInMilliseconds: 60000 });
    } catch (e) { console.log("FAIL", g, String(e).slice(0, 400)); }
  }
};
await Promise.all(Array.from({ length: 6 }, work));
await b.close({ silent: true });
console.log("done", frames.length);
process.exit(0);
