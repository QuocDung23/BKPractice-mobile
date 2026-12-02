# Implement Submission Result View

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/app/submission-result.tsx` — reads `submissionId` from Expo Router and passes a single string ID to the screen.
- `src/domain/submissions/submission-detail.ts` and `src/domain/submissions/index.ts` — add the typed Run/Submit response model, status set, pending-state helper, and UUID v4 guard.
- `src/lib/submissions/submission-repository.ts` and `src/lib/submissions/index.ts` — fetch the owner-scoped API detail with the existing authenticated HTTP client and validate the unknown response at the network boundary. Submit responses deliberately omit any unexpected stdout/stderr fields from the app model.
- `src/hooks/submissions/use-submission-detail.ts` and `src/hooks/submissions/index.ts` — load the detail, expose retryable request state, poll pending submissions every five seconds, and cancel timers/in-flight state updates when the route loses focus or unmounts.
- `src/components/problems/submission-result-view.tsx` — replace demo content with the real detail, status, available metadata, diagnostics, Run-only output, full source code, and copy action. Removes fake test rows, preview code, and editor CTA.
- `src/components/problems/code-highlighter-fallback.tsx` — shows the plain monospace fallback if the highlighter throws during render.
- `package.json` and `package-lock.json` — add `react-native-code-highlighter`, its pinned `react-syntax-highlighter` peer, the React Native compatible `expo-clipboard`, and the highlighter's TypeScript definitions.
- `.docs/pm/specs/submission-result-view/tasks.md` — records implemented items and the remaining platform/performance checks.

## Functions

### `isSubmissionPublicId` — `src/domain/submissions/submission-detail.ts`

- What it does: recognizes a UUID v4 public ID.
- Input: `string | undefined`.
- Output: a type guard that is true only for UUID v4 strings.
- Why it is written this way: invalid or missing route values must not trigger a request.

### `isSubmissionPending` — `src/domain/submissions/submission-detail.ts`

- What it does: identifies statuses that are still being judged.
- Input: `SubmissionStatus`.
- Output: `true` for `PENDING`, `QUEUED`, or `RUNNING`.
- Why it is written this way: the polling lifecycle depends on the backend status.

### `readUuid` — `src/lib/submissions/submission-repository.ts`

- What it does: validates a response UUID v4.
- Input: `unknown`.
- Output: the UUID string or a validation error.
- Why it is written this way: the API detail ID follows the same public ID contract as the route.

### `readDate` — `src/lib/submissions/submission-repository.ts`

- What it does: validates a date string.
- Input: `unknown`.
- Output: a parseable date string or a validation error.
- Why it is written this way: the UI formats only a valid backend timestamp.

### `readNullableText`, `readNullableCount`, and `readNullableNumber` — `src/lib/submissions/submission-repository.ts`

- What they do: validate nullable text, nonnegative integer metadata, and finite scores.
- Input: `unknown`.
- Output: the matching value or `null`.
- Why they are written this way: nullable backend values are preserved and are not silently converted to zero.

### `isSubmissionStatus` and `readSubmissionStatus` — `src/lib/submissions/submission-repository.ts`

- What they do: guard and parse the complete supported backend status set.
- Input: a string or `unknown`.
- Output: a `SubmissionStatus` type guard or validated status.
- Why they are written this way: an unknown status must not be presented as a known result.

### `readSubmissionError` — `src/lib/submissions/submission-repository.ts`

- What it does: parses an optional diagnostic object.
- Input: `unknown`.
- Output: a typed error with the message and only coordinates returned by the backend, or `null`.
- Why it is written this way: missing line/column data is not fabricated.

### `readSubmissionDetail` — `src/lib/submissions/submission-repository.ts`

- What it does: validates and decodes the full detail response.
- Input: untrusted `unknown` response data.
- Output: a discriminated Run/Submit `SubmissionDetail` or a validation error mapped by `fetchLearning` to a retryable service error.
- Why it is written this way: the UI receives only backend contract fields; Run output is parsed only for Run, and Submit output is discarded.

### `getDetail` — `src/lib/submissions/submission-repository.ts`

- What it does: requests one submission detail.
- Input: access token and UUID v4 public ID.
- Output: validated `Promise<SubmissionDetail>`.
- Why it is written this way: all network traffic stays in the repository layer and uses the app's existing auth refresh flow.

### `useSubmissionDetail` — `src/hooks/submissions/use-submission-detail.ts`

- What it does: connects auth state and route focus to detail loading, retry, and polling.
- Input: optional validated submission ID.
- Output: idle/loading/pending/success/error state and a retry callback.
- Why it is written this way: recursive timeouts prevent overlapping requests and cleanup stops polling when the screen blurs or unmounts.

### `formatCreatedAt` and `formatExecutionLocation` — `src/components/problems/submission-result-view.tsx`

- What they do: format the backend timestamp for the device locale and compose an optional diagnostic line/column label.
- Input: backend date string or a submission detail.
- Output: visible date or optional location string.
- Why they are written this way: presentation stays in the component and does not invent missing diagnostic coordinates.

### `SubmissionResultView` — `src/components/problems/submission-result-view.tsx`

- What it does: renders request states and a read-only result detail.
- Input: `{ submissionId: string | undefined }`.
- Output: loading/error/pending/detail UI; copies the full source with Expo Clipboard.
- Why it is written this way: the screen displays only persisted response fields and prevents Submit output from entering the view.

### `copySourceCode` — `src/components/problems/submission-result-view.tsx`

- What it does: copies the unmodified full source string and reports success/failure in the copy control.
- Input: none; reads the current detail's `sourceCode`.
- Output: `Promise<void>`.
- Why it is written this way: copying uses the full database value, independently of the highlighted display.

### `CodeHighlighterFallback` — `src/components/problems/code-highlighter-fallback.tsx`

- What it does: catches a render failure from the syntax highlighter and renders its supplied fallback.
- Input: highlighter children and plain-text fallback.
- Output: children until an error, then fallback.
- Why it is written this way: code remains readable if highlighting fails at runtime.

### `SubmissionResultRoute` — `src/app/submission-result.tsx`

- What it does: reads the optional query parameter and renders the module root component.
- Input: Expo Router local search params.
- Output: `SubmissionResultView` with a single ID string or `undefined`.
- Why it is written this way: route logic remains thin and malformed/array params are rejected before fetching.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| `react-native-code-highlighter` with `react-syntax-highlighter` 15.6.6 | Read-only code pane | Adds syntax highlighting for C, C++, Java, and Python; plain monospace remains available for unsupported languages and render errors. |
| `expo-clipboard` | Copy action | Uses the Expo SDK 58 compatible clipboard API on iOS, Android, and Web. |
| Expo Router | Route param and focus state | Uses the current route ID and stops polling when the route is not focused. |
| Existing `requestJson` / session refresh | Submission repository | Reuses authenticated API and token refresh behavior. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.
- iOS/Android/Web runtime checks and a 100,000-character performance check were not run.
- Dependency installation reported 17 npm audit findings; they were not audited as part of this feature.

## Left undone

- At this implementation stage, no mobile caller yet supplied a `submissionId`; the follow-up connects Problem detail to the approved status endpoint. Creating a new submission remains outside this feature.
- The screen has not been visually reviewed on iOS, Android, or Expo Web, and highlighter responsiveness at the backend maximum source size is unverified.
