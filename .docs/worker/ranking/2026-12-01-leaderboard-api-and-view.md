# Ranking API and view

Date: 2026-12-01
Spec: .docs/pm/specs/ranking/spec.md (Approved)
Plan: .docs/pm/specs/ranking/plan.md

## What was done

- `src/domain/ranking/leaderboard.ts` — added period, entry, page, and repository types for the approved leaderboard contract.
- `src/domain/ranking/index.ts` — exported the ranking domain types used by the hook and repository.
- `src/lib/ranking/leaderboard-repository.ts` — added the API request and response decoder. It validates period/date metadata, entries, nullable viewer rank, and pagination before returning server data.
- `src/lib/ranking/index.ts` — exposed the leaderboard repository to the hook.
- `src/hooks/ranking/use-leaderboard.ts` — loads one page through `useLearningRequest`; its key includes user, period, and page so old responses do not show after a selection or session change.
- `src/hooks/ranking/index.ts` — exported the hook to the Ranking component.
- `src/components/ranking/ranking-view.tsx` — replaced demo ranking data and unsupported filters with live data, a week/month switch, the existing podium/card/list styling, stats, pagination, and loading/error/empty states. The viewer appears in the podium, list, or pinned viewer card only once.
- `.docs/pm/specs/ranking/tasks.md` — recorded completed implementation items and remaining verification.

## Functions

### `readDateTime` — `src/lib/ranking/leaderboard-repository.ts`

- What it does: Validates an ISO timestamp and its calendar date.
- Input: `unknown` response value.
- Output: Validated timestamp string.
- Why it is written this way: Rejects malformed API metadata at the HTTP boundary.

### `readRank` — `src/lib/ranking/leaderboard-repository.ts`

- What it does: Accepts positive ranks, allowing `null` only for the viewer entry.
- Input: `unknown` rank and whether the entry may be unranked.
- Output: Positive integer rank or `null`.
- Why it is written this way: Matches the backend contract where only `me` can be unranked.

### `readEntry` — `src/lib/ranking/leaderboard-repository.ts`

- What it does: Decodes a leaderboard entry and its nonnegative XP/count fields.
- Input: `unknown` entry and optional unranked allowance.
- Output: `LeaderboardEntry`.
- Why it is written this way: Keeps untrusted JSON from reaching UI without shape checks.

### `decodeLeaderboard` — `src/lib/ranking/leaderboard-repository.ts`

- What it does: Validates the response period, dates, podium, rows, viewer, and pagination metadata.
- Input: `unknown` response plus requested period and limit.
- Output: `LeaderboardPage`.
- Why it is written this way: Invalid responses become the existing retryable response error instead of an empty table.

### `leaderboardRepository.list` — `src/lib/ranking/leaderboard-repository.ts`

- What it does: Requests `/api/leaderboard` with `period`, `page`, and `limit`.
- Input: Access token, period, page, and limit.
- Output: Promise of a decoded leaderboard page.
- Why it is written this way: Reuses `fetchLearning` for Bearer auth, refresh, HTTP failures, and response decoding.

### `useLeaderboard` — `src/hooks/ranking/use-leaderboard.ts`

- What it does: Loads a leaderboard page and returns loading, error, success, and retry state.
- Input: Period and requested page.
- Output: `LearningRequestResult<LeaderboardPage>`.
- Why it is written this way: Uses the shared session-aware request hook and keeps server state out of persistent stores.

### `formatXp` — `src/components/ranking/ranking-view.tsx`

- What it does: Formats XP with comma grouping.
- Input: XP integer.
- Output: Display string.
- Why it is written this way: Keeps score formatting consistent with the existing English Ranking UI.

### `changePeriod` — `src/components/ranking/ranking-view.tsx`

- What it does: Switches between week and month and resets pagination to page 1.
- Input: Current component state.
- Output: Updated period and page state.
- Why it is written this way: Implements the approved period control without adding another UI dependency.

### `RankingView` — `src/components/ranking/ranking-view.tsx`

- What it does: Renders the live leaderboard while preserving the current screen structure and styling.
- Input: No props; reads request state from `useLeaderboard`.
- Output: Ranking screen with podium, viewer position, paged rows, or request status.
- Why it is written this way: The route remains thin, and API state stays in the hook/repository layers.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript domain types | `src/domain/ranking/` | Represents the approved API contract without UI or HTTP dependencies. |
| Existing `fetchLearning` API client | `src/lib/ranking/` | Reuses the app's Bearer token, refresh, timeout, and failure behavior. |
| Existing `useLearningRequest` hook | `src/hooks/ranking/` | Reuses session-scoped loading, retry, and stale-response protection. |
| React Native `Image` | Ranking avatars | Displays backend avatar URLs and initials when the API returns `null`; this pattern is already used by Profile. |
| Existing `LearningStatus` and `LearningPagination` | Ranking UI | Reuses the shared loading/error/retry and page controls. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.
- Device inspection: not available. `xcrun simctl list devices booted` failed because CoreSimulatorService was disconnected; no iOS/Android visual pass was completed.
- Integration/test runner: not run; this repository defines no test script, and no test suite was added.

## Left undone

- Verify the live leaderboard with an authenticated student account and inspect the layout on iOS and Android after CoreSimulator becomes available.
