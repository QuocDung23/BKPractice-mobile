# Stabilize rank-up celebration layout

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved)

## What was done

- `src/components/quiz/rank-up-celebration.tsx` — removed scale transforms from the mascot and rank badge, and translate transforms from the title and XP chip. Their opacity reveals remain sequenced; layout positions remain fixed throughout.

## Functions

### `RankUpCelebration` — `src/components/quiz/rank-up-celebration.tsx`

- What it does: Renders the rank-up celebration with stable content positions.
- Input: Rank, XP award, close callback, and optional preview motion override.
- Output: The existing celebration overlay; mascot, badge, title, and XP do not move during entrance.
- Why it is written this way: Opacity animation preserves the existing reveal sequence without changing layout or visible coordinates.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native `Animated` | `rank-up-celebration.tsx` | Keeps the fade sequence while removing movement from the main content. |

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed

## Left undone

- None.
