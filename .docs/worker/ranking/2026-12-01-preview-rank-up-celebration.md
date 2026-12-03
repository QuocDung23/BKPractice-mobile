# Preview Quiz rank-up celebration

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved)

## What was done

- `src/app/rank-up-preview.tsx` — added a development-only route for opening the approved celebration UI in Simulator. Production builds redirect to Ranking.
- `src/components/quiz/rank-up-preview-view.tsx` — added a small preview wrapper that renders the existing celebration with sample display values (#1 and +10 XP); Continue returns to Ranking. This does not create a quiz attempt or call ranking/XP APIs.
- `src/components/ranking/ranking-view.tsx` — added a development-only entry point to open the preview from the Ranking tab.
- `src/components/quiz/index.ts` — exported the preview wrapper for the thin Expo Router route.
- `src/components/quiz/rank-up-celebration.tsx` — strengthened the side fireworks with two staggered bursts, larger rays, and a longer animation window. The simulator's reduced-motion mode shows static side bursts; the dev preview can force animation for visual review, while the real quiz flow still honors the system preference.

## Functions

### `RankUpPreviewRoute` — `src/app/rank-up-preview.tsx`

- What it does: Opens the preview component in development and redirects production builds to Ranking.
- Input: None.
- Output: The development preview route or a production redirect.
- Why it is written this way: Keeps the dev-only preview out of production behavior and leaves the route as a thin Expo Router entry.

### `RankingView` — `src/components/ranking/ranking-view.tsx`

- What it does: Shows a dev-only button on Ranking to open the preview route.
- Input: None.
- Output: Ranking screen with the local preview entry in development; unchanged screen in production.
- Why it is written this way: Makes the preview reachable through the simulator UI without using shell deep-link commands.

### `RankUpPreviewView` — `src/components/quiz/rank-up-preview-view.tsx`

- What it does: Renders the existing rank-up celebration for visual review.
- Input: None; the preview uses fixed display-only values.
- Output: The existing full-screen celebration UI.
- Why it is written this way: Reuses the shipped component so the simulator shows its real layout and animation without changing user progress.

### `RankUpCelebration` — `src/components/quiz/rank-up-celebration.tsx`

- What it does: Shows two more visible firework bursts on both sides during the celebration sequence.
- Input: Existing rank, XP award, close callback, and an optional preview-only motion override.
- Output: The same celebration overlay with staggered side bursts that fade to a subtle rest state, or static side bursts when reduced motion is enabled.
- Why it is written this way: Keeps one shared animation timeline and avoids adding a loop or another animation dependency; only the dev preview may bypass reduced motion so the burst can be inspected.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Expo Router | `src/app/rank-up-preview.tsx` | Provides a direct development route to inspect the UI in Simulator. |
| React Native component reuse | `rank-up-preview-view.tsx` | Shows the same celebration component used by quiz results. |
| React Native `Animated` native driver | `rank-up-celebration.tsx` | Runs the two one-shot fireworks bursts with the existing progress timeline. |

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed

## Left undone

- The preview uses sample rank/XP only in this development-only route; real quiz results retain the approved XP/rank eligibility checks.
