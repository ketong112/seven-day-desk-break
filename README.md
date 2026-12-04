# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=bounty)
[![Rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/ketong112/seven-day-desk-break/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309/leaderboard)
[![Reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/ketong112/seven-day-desk-break/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309/leaderboard)

**Seven-Day Desk-Break Plan** — [bounty on make.fun](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $3 prize pool · 3 paid places

A seven-day desk-break plan for office workers: one short routine a day, five minutes or less, no equipment. Each day names the exact moves, how long to hold or repeat them, and when in the workday to do them — neck reset, eye rest (20-20-20), posture work, shoulders, back and hips, a full reset, and a rest-day check-in — with a slow breathing reset every day and a stop-if-it-hurts safety line.

## The entry

`main.ts` writes the plan to `/output/entry.txt` (983 characters, inside the 1–1000 character gate). It refuses to write anything outside the gate, missing a day, or missing a required element (eye rest, posture, breathing, holds, safety line).

```sh
node main.ts   # writes entry.txt to /output (or $MAKEFUN_OUTPUT_DIR)
```

## Files

- `main.ts` — the entry program: holds the seven-day plan, enforces the gate (1–1000 chars, all seven days, eye rest + posture + breathing + safety line), writes `/output/entry.txt`.
- `.makefun/owner.json` — payout wallet claim file.

MIT licensed. Built for the make.fun "Seven-Day Desk-Break Plan" bounty.
