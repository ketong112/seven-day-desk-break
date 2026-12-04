import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Seven-Day Desk-Break Plan: one short routine a day, five minutes or
// less, no equipment, at your desk. Each day names the exact moves, how
// long to hold or repeat them, and when in the workday to do them, so a
// beginner can follow it cold. Every day ends with a slow breathing
// reset. Safety first: only gentle seated or standing moves, no strain,
// no risky positions, nothing that needs supervision.
const days = [
  "Seven-Day Desk-Break Plan: 5 min a day, no equipment.",
  "Mon 10:30 - Neck: rolls, 5 each way; chin tucks, hold 5 sec x6; shoulder rolls, 10 forward, 10 back; 3 breaths (in 4 sec, out 6 sec).",
  "Tue 15:00 - Eyes: 20-20-20, look 20 ft away 20 sec x6; slow blinks x10; palm eyes 30 sec; 3 breaths.",
  "Wed 11:00 - Posture: sit tall, feet flat; blade squeezes, hold 5 sec x8; seated twist, hold 15 sec each side; arms up, hold 10 sec x3; 3 breaths.",
  "Thu 14:30 - Shoulders: arm circles, 10 each way; cross-body stretch, hold 20 sec each arm; wrist circles, 10 each way; finger spreads x10; 3 breaths.",
  "Fri 10:00 - Back & hips: seated cat-cow x8; hip marches, 10 each leg; forward fold, hold 20 sec; side bends, hold 10 sec each side; 3 breaths.",
  "Sat 09:00 - Full reset: neck rolls x5 each way; shoulder rolls x10; 20-20-20 x3; back stretch, hold 15 sec; 5 breaths (in 4, out 6 sec).",
  "Sun - Rest: 2-min check-in - chin tucks x6, shoulder rolls x10, 20-20-20 x3, 3 breaths. Stop if anything hurts.",
];

const text = days.join("\n\n");

// Gate: the sealed scorer only accepts entry.txt of 1-1000 UTF-8
// characters, not only white space. Refuse to write anything outside
// the gate rather than submit an invalid entry.
const trimmed = text.trim();
if (trimmed.length < 1 || trimmed.length > 1000) {
  throw new Error(`entry is ${trimmed.length} characters, outside the 1-1000 gate`);
}
if (trimmed.length === 0) {
  throw new Error("entry is only white space");
}
// The brief needs all seven days, one routine each, with stretches,
// eye rest, posture work and a breathing reset in the plan.
for (const day of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
  if (!trimmed.includes(day)) {
    throw new Error(`entry is missing ${day}`);
  }
}
for (const must of ["20-20-20", "Posture", "breaths", "hold", "Stop if anything hurts"]) {
  if (!trimmed.includes(must)) {
    throw new Error(`entry is missing required element: ${must}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
console.log(`wrote entry.txt (${trimmed.length} characters)`);
