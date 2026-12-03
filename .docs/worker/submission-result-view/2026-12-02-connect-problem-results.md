# Connect Problem Results

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/domain/submissions/submission-detail.ts` — adds the Problem submission progress state and response model.
- `src/lib/submissions/submission-repository.ts` — adds parsing and authenticated fetching for `GET /api/submissions/problems/:problemId/status`.
- `src/hooks/submissions/use-problem-submission-status.ts` — loads the latest official Submit state for the focused Problem detail screen and exposes the existing retry pattern.
- `src/components/problems/problem-detail-view.tsx` — enables Results when the backend provides a submission ID, routes to the matching result, retries transient status errors, and reflects solved state from Progress or the submission status.
- `src/components/problems/problem-row.tsx` — adds an explicit `Solved`/`Not solved` badge based on the real Progress API flag.
- `.docs/pm/specs/submission-result-view/` — records the caller/status endpoint and solved label requirements in the approved feature documents.

## Functions

### `readProblemSubmissionStatus` — `src/lib/submissions/submission-repository.ts`

- What it does: validates the `READY`, `JUDGING`, or `SOLVED` state and an optional public submission ID.
- Input: untrusted `unknown` API response.
- Output: `ProblemSubmissionStatus`, or a validation error mapped to a retryable service error.
- Why it is written this way: READY can have a previous failed submission ID; JUDGING and SOLVED must identify a result record.

### `getProblemStatus` — `src/lib/submissions/submission-repository.ts`

- What it does: fetches the current user's latest official Submit status for one Problem.
- Input: access token and Problem UUID.
- Output: `Promise<ProblemSubmissionStatus>`.
- Why it is written this way: the backend enforces ownership and returns the public ID needed by the detail route.

### `useProblemSubmissionStatus` — `src/hooks/submissions/use-problem-submission-status.ts`

- What it does: connects focused-screen state to the backend status request.
- Input: optional Problem UUID.
- Output: the shared `LearningRequestResult` with loading/error/retry and status data.
- Why it is written this way: reuses the app request lifecycle and avoids fetching for a missing Problem ID or a blurred screen.

### `ProblemDetailView` — `src/components/problems/problem-detail-view.tsx`

- What it does: displays the latest submission action, opens the result route with its real public ID, and shows the solved marker.
- Input: existing Problem route ID/slug and API results.
- Output: Result navigation, retry/no-result states, and an explicit solved label.
- Why it is written this way: no submission ID or solved status is inferred by the client.

### `ProblemRow` — `src/components/problems/problem-row.tsx`

- What it does: renders an explicit solved/unresolved badge and matching accessibility label.
- Input: existing `PublishedProblem`, including backend-derived `solved`.
- Output: a `Solved` or `Not solved` list row.
- Why it is written this way: a green icon alone did not clearly distinguish completed Problems.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Existing `fetchLearning` / auth refresh | Status repository | Uses the authenticated gateway endpoint and current session behavior. |
| Expo Router and existing `useLearningRequest` | Status hook and Problem detail | Connects the fetched ID to navigation and supports retry/focus behavior. |
| Existing Progress API model | Problem list/detail | Keeps solved state tied to backend confirmation. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.
- No tests were run.

## Left undone

- Mobile still has no Run/Submit creation flow. Results opens the latest official Submit returned by the backend status endpoint; when there is no submission, the screen shows an empty state.
- iOS/Android/Web visual checks were not run.
