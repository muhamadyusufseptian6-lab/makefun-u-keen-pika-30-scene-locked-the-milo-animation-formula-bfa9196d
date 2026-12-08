// Scene-Locked: The Milo Animation Formula
// Writes the LANTERN-LOCK v3 formula to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). Deterministic, stdlib-only, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "LANTERN-LOCK v3: Milo and the Rain Lantern — 3x4s=12s, 9:16",
  "LOCK: milo.png = ONLY identity ref. Keep: orange tabby, green eyes, blue scarf knot-left, M-mark, 3 cheek/4 tail stripes. No beautify/re-face; identity > effects.",
  "SHOT: [LOCK] + Pixar 3D, warm key, rain alley, 35mm, ease in-out; {beat}; seed 777001. SDXL sheet>IP-Adapter 0.82>Wan2.1-FLF2V-14B UniPC 36 steps CFG5.5 motion 0.6, 49f@16>RIFE 72f. NEG morph/flicker/text.",
  "S1[0-4s] Milo walks in rain to a dark lantern. S2[4-8s] He noses the rim; lantern blooms gold; rain sparks. S3[8-12s] Hare+Wren join under 1 umbrella; Milo shares light.",
  "SOUND: 12s rain bed -26dBFS + 60BPM piano, never restarted; lantern hum 220Hz -30dBFS from S2; meow M.wav S2/S3; Milo voice: baritone 90wpm, 1 line S3, same take, piano ducks -4dB; -16LUFS/-1dBTP.",
  "GATE: check eyes/scarf/stripes head/mid/tail; drift>same seed motion 0.4 re-run; last frame=next first frame; milo.png never replaced. Break one lock, restart from sheet — Milo never changes mid-rain.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Self-check: the kit gate is UTF-8, 1-1000 chars, not only whitespace, and
// the formula must carry all five blocks (LOCK / SHOT / scenes / SOUND / GATE).
const REQUIRED = ["LANTERN-LOCK", "LOCK:", "SHOT:", "S1[0-4s]", "S2[4-8s]", "S3[8-12s]", "SOUND:", "GATE:", "milo.png", "777001"];
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  console.error(`entry length ${ENTRY.length} outside gate 1-1000`);
  process.exit(1);
}
for (const token of REQUIRED) {
  if (!ENTRY.includes(token)) {
    console.error(`entry missing required token: ${token}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
