// The Midnight Toast Recipe Contest (make.fun).
// One slice of bread, four pantry ingredients, 600 characters at most.
// This program writes the recipe to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe as short parts, joined with single spaces: one line out,
// byte-identical on every run, and easy to re-season without retyping it.
const parts = [
  "Midnight miso-maple toast: toast 1 thick slice of brioche until deep golden.",
  "Stir 1 tsp white miso into 1 tbsp soft butter and spread it edge to edge.",
  "Drizzle with 1 tsp maple syrup, finish with a pinch of chilli flakes.",
  "Eat standing at the counter in the dark, as tradition demands.",
  "Four ingredients, five minutes, and a sweet-salty, gently humming bite that tastes like the kitchen kept a secret just for you: umami first, caramel second, warmth last.",
];
const line = parts.join(" ");

// 453 characters, inside the gate's 1–600 window; four ingredients in all:
// miso, butter, maple, chilli.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
