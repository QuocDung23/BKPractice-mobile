# Anchor rank-up content to the modal viewport

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved)

## What was done

- `src/components/quiz/rank-up-celebration.tsx` — positioned the mascot, rank badge, title, and XP group against the modal root instead of the safe-area view. Kept the continue button inside the safe area at the bottom.
- Reopened the preview on iPhone 17 Simulator and confirmed the group stayed in place across a further three-second observation.

## Function

### `RankUpCelebration`

- What it does: Shows the rank-up celebration after a quiz.
- Input: Rank, XP awarded, close callback, and optional preview motion override.
- Output: A fixed-position celebration group and a bottom-pinned continue button.
- Why it is written this way: The content anchor no longer follows safe-area inset changes after the modal opens.

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed
- iPhone 17 Simulator: verified the content position remained stable after three seconds.

## Left undone

- None.
