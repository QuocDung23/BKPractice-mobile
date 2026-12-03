# Remove dev rank-up preview button from Ranking

Date: 2026-12-01
Spec: .docs/pm/specs/ranking/spec.md (Approved)
Plan: .docs/pm/specs/ranking/plan.md

## What was done

- `src/components/ranking/ranking-view.tsx` — removed the `__DEV__`-gated "Xem thử hiệu ứng thăng hạng" button and its navigation to `/rank-up-preview`, along with the now-unused `router`, `Pressable`, and `Text` imports. This keeps the Ranking screen to real leaderboard data only (FR-004, FR-009).

## Functions

### `RankingView` — `src/components/ranking/ranking-view.tsx`

- What it does: renders the Ranking tab with period selection, podium, pager, viewer card, and loading/error states from `useLeaderboard`.
- Input: none (props: none).
- Output: `ReactElement` for the Ranking screen.
- Why it is written this way: the dev-only preview button was not part of the approved ranking scope; removing it also removes the unused navigation import. No behavior for real leaderboard data changed.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native | `src/components/ranking/ranking-view.tsx` | `ScrollView` and `View` remain the screen layout after removing the unused `Pressable`/`Text` imports. |
| Expo Router | `src/components/ranking/ranking-view.tsx` | Import removed because the Ranking screen no longer pushes any route. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- `src/app/rank-up-preview.tsx` and `src/components/quiz/rank-up-preview-view.tsx` still exist and are now unreachable from the Ranking screen. Removing them was not part of this request.
- `src/hooks/quiz/use-quiz-data.ts` still has a separate `__DEV__` log branch; unrelated to this change and left untouched.
