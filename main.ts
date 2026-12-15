// Kitchen Perfumery — an original inspired-by blend, weighed in grams.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Inspired-by blend (original, not the branded perfume) — 30.0g batch, cosmetic-grade diluted accords/oils.
TOP: blackcurrant accord 1.2g, pear accord 0.9g.
HEART: iris accord 1.5g, jasmine absolute (10%) 1.2g, orange blossom accord 0.9g.
BASE: praline accord 1.8g, vanilla (10%) 1.5g, patchouli oil 0.3g, tonka accord 0.9g.
CARRIER: perfumer's alcohol 19.8g (10.2g + 19.8g = 30.0g).
MIX: weigh base, heart, then top into clean glass; stir 1 min; add alcohol, cap, shake gently 30 sec.
MACERATE: dark and cool 14 days; shake daily 3 days, then rest; wait 48h before decanting. Too sweet? Next batch praline -0.3g, iris +0.3g.
SAFETY: patch-test inner elbow, wait 24h; stop if irritation. Keep from eyes, flame, broken skin, children.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
