# Quiz rank-up celebration

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved)

## What was done

- `src/hooks/ranking/use-leaderboard.ts` - added an optional `enabled` argument so Quiz Result only requests the leaderboard when the approved conditions are met.
- `src/components/quiz/quiz-question-view.tsx` - reads the weekly rank while the Quiz flow is active and passes a successful rank snapshot with the result route. An unranked snapshot is represented separately from a missing snapshot.
- `src/components/quiz/quiz-result-view.tsx` - validates the temporary snapshot, reads the new weekly rank only when this attempt received XP, and shows the celebration only for an improved rank.
- `src/components/quiz/rank-up-celebration.tsx` - added the full-screen celebration overlay with mascot, rank, XP, gold rings, one confetti burst, Continue, Android back handling, accessibility labels, and reduced-motion fallback.
- `src/assets/images/ranking-rank-up-0.jpg` and `src/assets/images/ranking-rank-up-1.jpg` - extracted the two approved mascot poses from the supplied HTML reference.
- `.docs/pm/specs/ranking-rank-up/tasks.md` - marked the implementation and repository checks complete; noted that simulator services were unavailable.

## Functions

### `useLeaderboard` - `src/hooks/ranking/use-leaderboard.ts`

- What it does: Loads the requested leaderboard page, with an option to keep the request idle.
- Input: Period, page, and optional `enabled` flag (defaults to `true` for existing callers).
- Output: Existing `LearningRequestResult<LeaderboardPage>`.
- Why it is written this way: Reuses the current request/repository path and avoids a ranking request when XP is zero or there is no valid before-rank snapshot.

### `showQuizResult` - `src/components/quiz/quiz-question-view.tsx`

- What it does: Replaces the active Quiz route with its result route and passes the successful weekly-rank snapshot.
- Input: Finished attempt ID.
- Output: Expo Router navigation; omits the snapshot when the request failed or is still loading.
- Why it is written this way: Keeps the snapshot in the active Quiz navigation flow without persistent storage or blocking Quiz completion.

### `QuizResultView` - `src/components/quiz/quiz-result-view.tsx`

- What it does: Compares the before/after weekly ranks after reading the real Quiz result and mounts the overlay only on promotion.
- Input: Attempt ID and optional temporary `rankBefore` route parameter.
- Output: Existing result screen, optionally covered by `RankUpCelebration`.
- Why it is written this way: Server `xpAwarded` and leaderboard ranks remain authoritative; ranking failures leave the result screen usable.

### `RankUpCelebration` - `src/components/quiz/rank-up-celebration.tsx`

- What it does: Displays the rank-up reward and animates a short, single-pass celebration.
- Input: New rank, server-awarded XP, and close callback.
- Output: Accessible full-screen modal; Continue or Android back closes it.
- Why it is written this way: Uses one native-driven animation timeline and the app's existing reduced-motion hook, with no new dependency or repeating animation.

### `ringScale` and `ringOpacity` - `src/components/quiz/rank-up-celebration.tsx`

- What they do: Map the shared animation progress to the two gold-ring scale and opacity values.
- Input: Each ring's start point in the animation timeline.
- Output: Native Animated interpolations.
- Why they are written this way: Both rings can share one cleaned-up timeline while expanding in sequence.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Expo Router route params | Quiz question and result views | Carry an in-flow rank snapshot without persistent storage. |
| React Native `Animated` | Rank-up celebration | Reuses the app's animation primitive and native driver for opacity/transforms. |
| Reanimated `useReducedMotion` | Rank-up celebration | Honors the device's reduced-motion preference with a static overlay. |
| Expo `StatusBar` | Rank-up modal | Keeps status-bar text readable over the dark celebration background. |
| Existing leaderboard repository/hook | Quiz flow | Reads actual weekly ranks and keeps API errors separate from Quiz success. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `xcrun simctl list devices booted`: unavailable; CoreSimulatorService could not connect or find runtimes.
- Automated tests and simulator visual checks were not run.

## Left undone

- Verify the animation on an iOS and Android simulator when CoreSimulator/Android emulator services are available.
