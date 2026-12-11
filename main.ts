// One Sentence to Grow AgentQuest — make.fun entry, draft 3 (Crew Quest).
// Round 2 scored 472,649 (below the 550k rewrite line), so this draft swaps
// the Mint Window mechanism for a five-person crew: recruitment is forced by
// the mint condition itself, and nobody wanting to break the streak keeps
// all five checking in daily: mints, check-ins and recruitment in one loop.
// Writes the sentence to /output/entry.txt. Deterministic, zero dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
const SENTENCE =
  "Give every player a crew of five: the daily crew badge only mints when all five check in, so anyone without a crew recruits friends, and nobody wants to be the one who broke the streak.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
