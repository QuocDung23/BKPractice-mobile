# Use live data on Profile

Date: 2026-12-01
Spec: .docs/pm/specs/auth/spec.md (Approved)
Plan: .docs/pm/specs/auth/plan.md

## What was done

- `src/components/profile/profile-view.tsx` — replaced mock solved, rank, and quiz metrics with repository and weekly leaderboard data; removed the Level 8 fallback, mock badges, class/faculty value, and default-language value. The rank label now reads “Current rank”; quiz count is labeled “Quizzes passed this week”.
- `src/domain/problems/problem.ts` — added the solved-problem count operation to the problem repository contract.
- `src/lib/problems/problem-repository.ts` — added parsing and retrieval for the authenticated learner's total solved Problems.
- `src/hooks/problems/use-solved-problem-count.ts` and `src/hooks/problems/index.ts` — exposed the solved count through the shared learning request hook.

## Functions

### `ProfileView` — `src/components/profile/profile-view.tsx`

- What it does: Renders profile information and live solved count, current weekly rank, and weekly quizzes passed. Missing or unavailable metrics display an em dash; retryable errors show a retry action.
- Input: No props; reads the authenticated profile and session from existing hooks/stores.
- Output: React Native Profile screen.
- Why it is written this way: Uses existing auth, learning request, and leaderboard layers; no profile metrics are hardcoded.

### `countSolvedProblems` — `src/lib/problems/problem-repository.ts`

- What it does: Fetches page 1 with one item from `/api/progress/me/problems` and returns the server's total.
- Input: Auth token.
- Output: Number of solved Problems.
- Why it is written this way: Uses the existing paginated progress endpoint and shared response validation.

### `readSolvedProblem` — `src/lib/problems/problem-repository.ts`

- What it does: Validates a solved-progress row's problem UUID and solve timestamp.
- Input: Unknown API response value.
- Output: Validated `{ problemId, solvedAt }` row.
- Why it is written this way: Keeps malformed progress responses from being accepted by the shared page parser.

### `useSolvedProblemCount` — `src/hooks/problems/use-solved-problem-count.ts`

- What it does: Loads the signed-in learner's solved Problem total.
- Input: None; obtains the auth token through `useLearningRequest`.
- Output: Standard learning request state for a number.
- Why it is written this way: Matches the existing hook pattern for authenticated learning data.

### `retryStats` — `src/components/profile/profile-view.tsx`

- What it does: Retries failed solved-count and leaderboard requests.
- Input: None; reads the current request states in `ProfileView`.
- Output: Starts applicable retries.
- Why it is written this way: Only retries requests currently in an error state.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| `fetchLearning` and `readPage` | Problem repository | Reuse the authenticated API client and page validation for the solved total. |
| `useLearningRequest` | Solved-count hook | Reuse shared loading, error, and retry behavior. |
| `useLeaderboard("week", 1)` | Profile view | Read the current weekly rank and quizzes passed from the existing ranking API. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed without warnings.
- Mock-data scan in `profile-view.tsx`: no matches for the removed profile values.

## Left undone

- Visual review on an iOS or Android simulator was not performed.
