// A game character reviews the player who controls them, Yelp-style.
// The review praises the hero's patience under a mountain of hoarded
// cheese wheels, then docks one star for the lava incident.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "Four stars: brave, loyal, carries 400 cheese wheels without complaint; loses one star for jumping into lava to check if it was lava.";

// Gate guard: the entry must be 1-199 characters and not only whitespace,
// so fail loudly here rather than ship a line the scorer would refuse.
if (review.trim().length === 0 || [...review].length > 199) {
  throw new Error(`review length ${[...review].length} is outside the 1-199 gate`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
console.log(`wrote entry.txt (${[...review].length} chars) to ${outputDir}`);
