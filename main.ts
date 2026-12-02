// The Midnight Toast Recipe Contest (make.fun).
// One toast recipe: a single slice of bread, at most four ordinary pantry
// ingredients, at most 600 characters. The sealed gate reads
// /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Midnight miso-maple toast: toast 1 thick slice of brioche until deep golden. Stir 1 tsp white miso into 1 tbsp soft butter and spread it edge to edge. Drizzle with 1 tsp maple syrup, finish with a pinch of chilli flakes. Eat standing at the counter in the dark, as tradition demands. Four ingredients, five minutes, and a sweet-salty, gently humming bite that tastes like the kitchen kept a secret just for you: umami first, caramel second, warmth last.";

// Write the recipe verbatim, so every run is byte-identical. The gate
// counts characters, not words: 453 here, inside its 1–600 window. Four
// ingredients, counted twice: miso, butter, maple, chilli. Four.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
