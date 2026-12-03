# View result button state

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/components/problems/problem-detail-view.tsx` — kept the footer button labeled `View result`; it is white before a submission/solve state and uses the existing primary color when a submission ID exists or the Problem is solved. Removed the `No results yet` label and empty-result hint. The button still opens the result route only with an ID, and retries retryable status errors.
- `.docs/pm/specs/submission-result-view/spec.md` — recorded the button label, color, and empty state behavior in SRV-FR-012 and acceptance criteria.
- `.docs/pm/specs/submission-result-view/plan.md` — aligned the button color rule with the approved spec.
- `.docs/pm/specs/submission-result-view/tasks.md` — aligned the completed button task with the approved spec.

## Functions

### `ProblemDetailView` — `src/components/problems/problem-detail-view.tsx`

- What it does: renders Problem detail and its result action.
- Input: `idOrSlug`, the route identifier for the Problem.
- Output: the detail view with an always visible `View result` button; the button routes to the latest submission when an ID is available and can retry a retryable status request.
- Why it is written this way: the existing status hook provides the real submission ID and solved state, so the UI can communicate availability without presenting a fabricated “No result” result state.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native `Pressable`, `Text`, and `SymbolView` | Problem detail footer | Render an accessible, platform-compatible read-only navigation action. |
| Expo Router | `ProblemDetailView` | Open the submission result route using the backend submission ID. |
| Existing problem submission status hook | `ProblemDetailView` | Select button color/action from backend status and solved state. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None within this button behavior change.
