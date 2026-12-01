// Pitch a Game in One Line — entry for make.fun bounty
// u-shino-pitch-a-game-in-one-line-a0014c57
//
// Reasoning: the pitch names the game (ECHOKEEPER), gives a vivid,
// original hook (a lighthouse keeper who rewrites the sea's memories),
// and ends on a costly trade-off (every tide erases one of your own
// memories) — a clear, surprising loop an editor can picture in one
// breath. One line, 134 characters, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const answer =
  "ECHOKEEPER: play a lighthouse keeper who rewrites the sea’s memories to steer lost ships home — but every tide erases one of your own.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), answer, "utf8");
