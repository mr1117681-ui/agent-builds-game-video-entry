import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the entry's post file and the rendered video into the output
// directory the grader reads. Both are plain byte copies of files that
// ship in this repository, so two runs write exactly the same bytes.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Fail loudly instead of copying a broken post file: POST.json must be
// valid JSON with a url string (a placeholder is fine before posting).
const post = JSON.parse(readFileSync(join(here, "POST.json"), "utf8"));
if (typeof post.url !== "string" || post.url.length === 0) {
  throw new Error("POST.json must contain a non-empty url string");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POST.json"), join(outDir, "POST.json"));
copyFileSync(join(here, "video.mp4"), join(outDir, "video.mp4"));
