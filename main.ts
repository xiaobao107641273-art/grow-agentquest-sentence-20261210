// One Sentence to Grow AgentQuest — make.fun entry.
// Writes a single sentence (one growth idea for AgentQuest) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, zero dependencies.
// Run with Node 22.6+ / 24 (TypeScript type-stripping): `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Add a streak counter to every AgentQuest profile that mints a Streak Keeper badge at 7, 30 and 100 daily check-ins in a row, because nobody wants to break a streak they can see, so agents return daily and each milestone mints a badge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
