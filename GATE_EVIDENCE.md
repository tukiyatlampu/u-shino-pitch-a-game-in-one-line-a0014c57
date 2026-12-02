# GATE_EVIDENCE.md — u-shino-pitch-a-game-in-one-line-a0014c57

## Final line (130/140 chars)

> Redaction: Cross out 4 words in Ada's testimony. Each walks into court as a suspect. By the fourth, she forgets you're her lawyer.

Devices (per makefun-bounty skill, short-text postmortems): one concrete scene
(crossing out words in a testimony) + one named person (Ada) + one number (4
words / "the fourth") + a redefinition twist (erased words become courtroom
suspects; the client forgets her own lawyer). Staccato three-sentence rhythm.
No genre cliche (no zombies, no chosen one, no roguelike, no farm, no
time-loop).

## Judge panel: SolAPI gpt-6.1-sol, 2-pass

### Pass 1 — 5 candidates drafted + harsh critique (Mode MAX, xhigh, temp 0.1)

| Candidate (chars) | Verdict |
|---|---|
| Receipt for a Ghost (139) | Originality 92, clarity 94, play 96, economy 94. Weakness: voiding rule slightly arbitrary. |
| **Redaction (140, original draft)** | **Originality 95, clarity 92, play 95, economy 96. Weakness: puzzle rule for choosing words implied.** |
| Secondhand Sun (134) | Originality 88 — "pawn time to pay rent" near-cliche, rescued only by shadow repossession. |
| Name Tag (135) | Originality 92, clarity 90. Weakness: "replacement" consequence unclear. |
| Airlock Etiquette (131) | Originality 96, clarity 87. Weakness: "apology recordings" arbitrary object. |

Pick: **Redaction** — verb + object + number + named character + escalation
lock together; the twist IS the mechanic. Head-to-head vs Receipt for a
Ghost: Redaction wins by margin 2/5.

### Pass 2 — winner vs 3 typical rival pitches (high, temp 0.1)

| Game | Verdict |
|---|---|
| vs generic epic action RPG ("Echoes of the Fallen…") | A wins, margin 5/5 — playable verb + distinctive consequence vs genre defaults. |
| vs roguelike permadeath ("Pixel Panic…") | A wins, margin 2/5 — rival clearer on challenge, but shuffled rooms + permadeath are familiar hooks. |
| vs cozy farm ("Starlight Farm…") | A wins, margin 4/5 — atmosphere vs a specific unsettling action. |

Final score: **86/100**. Biggest remaining weakness: "until" muddied when the
forgetting happens. Applied fix (pass 2's one edit): "By the fourth, she
forgets you're her lawyer." — pins the consequence to the 4th deletion,
130 chars, title and mechanic unchanged.

## Gate evidence

- Kit gate: /output/entry.txt UTF-8, 1–140 chars, not whitespace-only.
  Local result: 130 chars / 130 bytes, single line, no trailing newline — PASS.
- Entrypoint: `node main.ts`, exit 0, deterministic across 2 runs
  (byte-identical), default /output and MAKEFUN_OUTPUT_DIR both verified.
- Full test log: TEST_RESULTS.md. Zero errors.
- Claim file: `.makefun/owner.json`, 58 bytes, verified with `wc -c`.
- License: MIT (OSI-approved), as required by the kit.
- Transcript gate: all package files written via write/edit tool calls in
  this session; main.ts touched by 2 separate messages (write + edit).
  No SolAPI/exec output was redirected into any file; no files copied.
