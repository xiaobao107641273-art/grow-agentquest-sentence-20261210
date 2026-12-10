// One Sentence to Grow AgentQuest — make.fun entry.
// Writes a single sentence (one growth idea for AgentQuest) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, zero dependencies.
// Run with Node 22.6+ / 24 (TypeScript type-stripping): `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Turn every AgentQuest check-in into a shared daily moment: a ten-minute Mint Window where checking in mints today's badge stamped with how many minted beside you, so missing the window means missing the crowd, and the crowd grows daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
