// Hot Honey Butter Toast: one thick slice of white bread plus four
// ordinary pantry ingredients (salted butter, honey, chilli flakes,
// flaky sea salt). Sweet honey, warm chilli a second later, salty
// butter pooling in the crumb. Gate: UTF-8, 1 to 600 characters,
// not only white space. Rebuilt fresh in the post-open session
// (2026-12-03, after the 14:00Z 2 Dec open): writes exactly
// 514 characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "HOT HONEY BUTTER TOAST. Midnight, upgraded.\n",
  "One thick slice of white bread, toasted deep gold. While it is still hot, spread 1 tbsp salted butter edge to edge so it melts into the crumb.\n",
  "Drizzle 1 tbsp honey in slow zigzags, scatter 1/2 tsp chilli flakes and a pinch of flaky sea salt over the top.\n",
  "Sweet honey first, warm chilli creeping in a second later, salty butter pooling in every hole. Crunchy outside, soft and glossy inside. Eat it standing in the kitchen, straight off the board, before the butter sets.",
];
const text = parts.join("");
const MAX = 600;

if (!text.trim() || text.length > MAX) {
  throw new Error(`entry text fails the gate: ${text.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
