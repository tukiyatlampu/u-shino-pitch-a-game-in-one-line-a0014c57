# TEST_RESULTS.md — u-shino-pitch-a-game-in-one-line-a0014c57

Date: 2026-12-03 (WIB). Runner: Node v24.22.1 (grader runs Node 22.23.4, which
runs TypeScript natively — same execution path). All commands run from the
package root. Zero errors in every check.

## 1. Entrypoint run (grader path, default /output)

```
$ node main.ts
Redaction: Cross out 4 words in Ada's testimony. Each walks into court as a suspect. By the fourth, she forgets you're her lawyer.
exit=0
$ wc -c /output/entry.txt
130 /output/entry.txt
```

## 2. Entrypoint run (MAKEFUN_OUTPUT_DIR honoured, determinism)

```
$ MAKEFUN_OUTPUT_DIR=/tmp/qa-out1 node main.ts   # exit 0
$ MAKEFUN_OUTPUT_DIR=/tmp/qa-out2 node main.ts   # exit 0
$ cmp /tmp/qa-out1/entry.txt /tmp/qa-out2/entry.txt
DETERMINISTIC: identical
```

## 3. Gate simulation (sealed scorer criteria, checked locally)

| Check | Result |
|---|---|
| UTF-8 decodes | PASS |
| Length 1–140 chars | PASS — 130 chars / 130 bytes |
| Not only whitespace | PASS |
| Single line, no trailing newline | PASS |
| Names the game (`Redaction:`) | PASS |

## 4. Self-checks inside main.ts (all exercised)

- Length guard 1–140: PASS (130)
- Single-line / no surrounding whitespace: PASS
- Title prefix `Redaction:` present: PASS
- No double spaces: PASS
- Byte-for-byte verify of written file vs LINE: PASS

## 5. Claim file

```
$ wc -c .makefun/owner.json
58 .makefun/owner.json
```

Content: `{"wallet": "G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod"}` + trailing
newline — byte-identical to the required 58-byte format.

## Verdict: ZERO-FAIL QA PASS — 0 errors, entry valid for the gate.
