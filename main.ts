// dad-404-explainer-r2 — make.fun one-liner entry.
// Explains a 404 to a smart non-technical dad, in 30 words or fewer,
// with one useful next step. Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "That page is gone, like dialing a number that no longer exists. The site moved or deleted it. Go back and search the site's homepage for the page name.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Never writes inside the repo: the scoring sandbox mounts /bot read-only.
