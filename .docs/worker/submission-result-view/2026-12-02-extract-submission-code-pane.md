# Extract submission code pane

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/components/problems/submission-code-pane.tsx` — added a focused component for the read-only source pane, syntax highlighting/plain-text fallback, and copy action.
- `src/components/problems/submission-result-view.tsx` — replaced the inline code pane and its local copy state with `SubmissionCodePane`.

## Functions

### `SubmissionCodePane` — `src/components/problems/submission-code-pane.tsx`

- What it does: renders source code, chooses syntax highlighting or the monospace fallback, and shows copy feedback.
- Input: submission ID, language, and complete source code.
- Output: the code section with horizontal scrolling and copy controls.
- Why it is written this way: the code display and copy behavior form one self-contained screen section and were making the result screen harder to scan.

### `copySourceCode` — `src/components/problems/submission-code-pane.tsx`

- What it does: copies the source code and records success/failure feedback.
- Input: the component's current source code and submission ID.
- Output: `Promise<void>`; updates local copy state after Clipboard resolves or rejects.
- Why it is written this way: copy state now belongs to the code pane that presents the copy action.

### `SubmissionResultView` — `src/components/problems/submission-result-view.tsx`

- What it does: renders the overall read-only result screen.
- Input: submission ID and optional Problem difficulty.
- Output: result details and a `SubmissionCodePane` for available source code.
- Why it is written this way: delegates code-specific rendering and interaction to its own component.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native components | `SubmissionCodePane` | Render a selectable, horizontally scrollable read-only code pane across platforms. |
| Expo Clipboard | `copySourceCode` | Copy the exact source returned by the backend. |
| `react-native-code-highlighter` and existing fallback | `SubmissionCodePane` | Highlight supported languages while preserving plain-text viewing if highlighting fails or is unsupported. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
