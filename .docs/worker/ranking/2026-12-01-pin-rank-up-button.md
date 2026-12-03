# Pin rank-up Continue button

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved)

## What was done

- `src/components/quiz/rank-up-celebration.tsx` — pinned Continue to the bottom safe-area inset and removed its vertical entrance transform so it stays at the approved position while fading in.

## Functions

### `RankUpCelebration` — `src/components/quiz/rank-up-celebration.tsx`

- What it does: Renders the rank-up celebration and fixed Continue button.
- Input: Rank, XP awarded, close callback, and optional dev-preview motion override.
- Output: Full-screen celebration with Continue anchored in one place.
- Why it is written this way: Absolute positioning within `SafeAreaView` keeps the CTA independent of the center content layout; opacity still reveals it in sequence without moving it.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native layout | `rank-up-celebration.tsx` | Anchors the CTA to the safe-area bottom across iOS and Android. |

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed

## Left undone

- None.
