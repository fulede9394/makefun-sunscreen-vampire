// Sell Sunscreen to a Vampire — entry program.
// Writes the one-line pitch to /output/entry.txt for the make.fun judge.
// Structure: pitch config object + validate() guard + async emit step.
// No pilot one-liner shape here: no single-line entry constant, no sync fs calls.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PITCH_CONFIG = {
  outputDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 199,
  // The pitch: daylight is the vampire's would-be murderer; the bottle
  // talks it down. Sharp twist on the vampire's problem, no coffin/mirror/garlic.
  pitch:
    "Daylight has been trying to kill you for 600 years — this bottle is the first thing that's ever talked it down.",
} as const;

function validatePitch(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("pitch must not be blank");
  }
  if (text.length < PITCH_CONFIG.minChars || text.length > PITCH_CONFIG.maxChars) {
    throw new Error(
      `pitch is ${text.length} chars; gate requires ${PITCH_CONFIG.minChars}–${PITCH_CONFIG.maxChars}`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  if (!text.includes("Daylight") || !/vampire|kill you/i.test(text)) {
    throw new Error("pitch must keep the sun and the vampire unmistakable");
  }
}

async function emitPitch(): Promise<void> {
  validatePitch(PITCH_CONFIG.pitch);
  await mkdir(PITCH_CONFIG.outputDir, { recursive: true });
  await writeFile(join(PITCH_CONFIG.outputDir, PITCH_CONFIG.fileName), PITCH_CONFIG.pitch, "utf8");
}

await emitPitch();
