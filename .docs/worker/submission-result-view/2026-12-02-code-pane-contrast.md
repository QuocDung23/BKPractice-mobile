# Fix Submission Code Pane Contrast

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/components/problems/submission-result-view.tsx` — set the code viewer's inner horizontal `ScrollView` and its content background to the app's dark green, and replaced washed-out token colors with higher-contrast colors. Applied the same background to the plain-text fallback.
- Kept `react-native-code-highlighter`: this screen is read-only and already uses the library; the attached image showed a theme/background integration issue, not the absence of a library.

## Functions

### `SubmissionResultView` — `src/components/problems/submission-result-view.tsx`

- What it does: renders the result and source viewer.
- Input: `{ submissionId: string | undefined }`.
- Output: result UI with a dark, readable code pane or plain-text fallback.
- Why it is written this way: the library's internal scroll area now receives explicit background styling, so token colors render against the intended dark surface.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Existing `react-native-code-highlighter` | Code pane | Keeps syntax highlighting, horizontal scrolling, and read-only rendering without adding another editor dependency. |
| React Native `ScrollView` styles | Highlighter and fallback | Applies the dark background to the actual scrolling surface, not only its parent container. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Device visual check: not run; only the supplied screenshot was reviewed.

## Left undone

- Verify the new contrast on iOS, Android, and Expo Web. No code editor or editable behavior was added.
