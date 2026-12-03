import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line office joke: performance-review angle.
// Tightened final: "apparently" lands drier than "turns out", and cutting
// "My manager said" removes throat-clearing — the twist is that
// "exceeds expectations" only means the bar was set at not quitting.
const JOKE =
  "My review said I 'exceed expectations' — apparently the expectation was that I'd quit in March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), JOKE + "\n", "utf8");
