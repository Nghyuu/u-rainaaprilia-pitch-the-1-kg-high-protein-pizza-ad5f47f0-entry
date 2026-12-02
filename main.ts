import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve our own location via import.meta.url (never process.cwd()).
const here = dirname(fileURLToPath(import.meta.url));
void here;

const pitch =
  "One kilo, about 150 g of protein, zero diet-food sadness. " +
  "A 300 g quark-and-egg-white dough bakes crisp in a home oven, " +
  "topped with 220 g tuna, 110 g golden halloumi, 80 g smoky tempeh, " +
  "110 g molten mozzarella and 110 g rich passata. " +
  "Salty, cheesy, properly filling \u2014 a whole pizza that eats like a feast " +
  "and works like a meal plan. Mix, top, bake, devour.";

if (pitch.length < 1 || pitch.length > 600) {
  throw new Error(`pitch length ${pitch.length} is outside 1-600`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, pitch, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the grader may own the file.
}
