# LANTERN-LOCK v3: Milo and the Rain Lantern — 3 scenes x 4s, seed 777001, 1 voice, 1 hum, 1 sheet

[![make.fun bounty](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/muhamadyusufseptian6-lab/makefun-u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/muhamadyusufseptian6-lab/makefun-u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A studio-to-model formula for AI animation video of Milo the Orange Cat and
the Rain Lantern: one character sheet, one seed, one sound bed, and a drift
gate — so the same orange tabby walks the same rain alley in every scene,
the lantern hums at the same 220 Hz from scene 2 on, and the reel restarts
from the sheet the moment any lock breaks.

## The formula (what `main.ts` writes)

**LANTERN-LOCK v3** — 3 scenes x 4s = 12s, 9:16:

1. **LOCK** — `milo.png` is the ONLY identity reference. Keep: orange tabby,
   green eyes, blue scarf knotted left, M-mark, 3 cheek / 4 tail stripes.
   No beautify, no re-face. Identity beats effects.
2. **SHOT** — `[LOCK]` + Pixar-style 3D, warm key, rain alley, 35mm,
   ease in/out, one beat per scene, seed 777001. SDXL sheet, IP-Adapter
   0.82, Wan2.1-FLF2V-14B (UniPC, 36 steps, CFG 5.5, motion 0.6),
   49 frames at 16 fps, RIFE to 72 frames. Negative: morph, flicker, text.
3. **SCENES** — S1: Milo walks in rain to a dark lantern. S2: he noses the
   rim, the lantern blooms gold, rain turns to sparks. S3: Hare and Wren
   join under one umbrella; Milo shares the light.
4. **SOUND** — one 12s rain bed at -26 dBFS plus 60 BPM piano, never
   restarted; lantern hum 220 Hz at -30 dBFS from S2; one meow (`M.wav`)
   reused in S2/S3; Milo's voice — baritone, 90 wpm, one line in S3, same
   take, piano ducks -4 dB. Master -16 LUFS / -1 dBTP.
5. **GATE** — check eyes, scarf and stripes at head, mid and tail of each
   scene; on drift, re-run that scene at the same seed with motion 0.4;
   the last good frame is the next scene's first frame; `milo.png` is never
   replaced. Break one lock and the reel restarts from the sheet — Milo
   never changes mid-rain.

## Run it

```sh
node --experimental-strip-types main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

Deterministic, stdlib-only (`node:fs`, `node:path`), no network, no clock.
Output is 996 characters of UTF-8, inside the kit gate of 1–1000.

## Bounty

[Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) — $2, top 3. Entry by [@budipetir-petirmax1000x](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d).

Referral: `515temp1`
