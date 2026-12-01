// The Solana One-Liner Open — entry program.
// Writes the one-line pitch to /output/entry.txt. No network, no
// environment, no randomness: the output is always exactly this line.
// One line of copy pitching Solana to someone who has never used it.
// The line is 124 characters, inside the gate's 1–200 range.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Send money to anyone on Earth in seconds for less than a cent — Solana is the internet's cash register, and it never closes.";
const outputDir = "/output";
const destination = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, line, "utf8");
console.log(`wrote ${destination} (${line.length} characters)`);
