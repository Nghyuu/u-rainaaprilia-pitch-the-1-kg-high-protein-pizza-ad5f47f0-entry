// Pitch the 1 kg High-Protein Pizza — program/v1 entry.
// Writes one original pitch to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node.js stdlib only. Deterministic: same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve data via this file's own location, never process.cwd().
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

const PITCH =
  "A kilo of pizza that earns its dinner. Start with a 320g dough of 200g strong bread flour and 120g Greek yoghurt — soft, chewy, and protein-packed before a topping touches it. Pile on 200g shredded chicken breast and 150g lean beef mince, 120g low-fat mozzarella over 120g rich passata, then peppers, red onion and mushrooms to finish the kilo. ";
const PITCH_TAIL =
  "Bake at 240°C for 12–14 minutes until the crust blisters and the cheese bubbles golden. Around 150g of protein, and it eats like a Friday-night treat, not a gym chore — crisp edges, juicy toppings, a whole kilo to share or devour.";

const FULL_PITCH = PITCH + PITCH_TAIL;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FULL_PITCH, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; never fail the run over a chmod.
}
