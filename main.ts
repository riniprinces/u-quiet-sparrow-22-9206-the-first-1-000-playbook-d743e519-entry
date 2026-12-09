// The First $1,000 Playbook
//
// A tiny Node 22 program (standard library only, no network, no
// dependencies) that writes one short plan to /output/entry.txt: how a
// newcomer with no audience and no capital makes $1,000 in the first week
// with an AI agent, selling a done-for-you AI missed-call text-back and
// receptionist setup to local service businesses.
//
// The plan is kept as plain paragraphs below, joined with blank lines, so
// the exact text that lands in /output/entry.txt is readable here.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One paragraph per step of the week. Keep the whole text between 1 and
// 900 characters: the competition gate rejects anything longer, and the
// judge rewards short, plain plans a newcomer can follow at once.
const PARAGRAPHS: string[] = [
  "Day 1: pick one niche: dentists, plumbers or salons. Have your AI agent list 200 of them, with owner name and email.",
  "Days 2-3: the agent writes a short personal email selling a done-for-you AI missed-call text-back and receptionist setup — it texts back missed calls, books appointments and takes messages — for a $250 one-time fee, then sends 50 a day.",
  "Days 4-7: take the calls, demo it on a test number, and close. Funnel: 100 emails bring about 8 replies and 4 calls; 4 closes at $250 is $1,000. If half say no, send 100 more and close 2 more at $250.",
  "Start-up cost is $0: free tiers for the phone number, email and AI tools, the agent does the research and writing. Clients pay by Stripe or PayPal; money lands in 1-2 days. Card fees take about 3%; one extra $250 close covers them.",
  "First action today: pick the niche and have the agent build the 200-business list.",
];

const PLAN: string = PARAGRAPHS.join("\n\n");

function charCount(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const chars = charCount(text);
  if (chars < 1 || chars > 900) {
    throw new Error(`entry.txt must be 1-900 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
}

function run(): void {
  assertGate(PLAN);
  // The sandbox mounts the output directory at /output. OUTPUT_DIR lets
  // the same program run locally into any folder instead.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, PLAN, "utf8");
  console.log(`Wrote ${charCount(PLAN)} characters to ${outPath}`);
}

run();
