# Delete demo Home data

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md

## What was done

- Removed `src/lib/home/demo-home.ts`, `src/domain/home/home-data.ts`, `src/hooks/auth/use-home-data.ts` and their barrel exports.
- `src/hooks/assignments/use-assignment-data.ts`, `src/hooks/problems/use-problem-data.ts`, `src/hooks/quiz/use-quiz-data.ts`: use the existing auth session directly as the previous sign-in check. Their separate demo data remains unchanged.

## Functions

### `useAssignmentData` - `src/hooks/assignments/use-assignment-data.ts`
- What it does: returns assignment demo data when signed in.
- Input: current auth session.
- Output: assignment data or null.
- Why it is written this way: preserves the prior session check without Home demo data.

### `useProblemData` - `src/hooks/problems/use-problem-data.ts`
- What it does: returns problem demo data when signed in.
- Input: current auth session.
- Output: problem data or null.
- Why it is written this way: preserves the prior session check without Home demo data.

### `useQuizData` - `src/hooks/quiz/use-quiz-data.ts`
- What it does: returns quiz demo data when signed in.
- Input: current auth session.
- Output: quiz data or null.
- Why it is written this way: preserves the prior session check without Home demo data.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React auth context | assignment, problem and quiz hooks | Reuse the existing session check. |
| TypeScript | hooks and exports | Check remaining callers. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.
- Searched `src` for the removed file, function and type: no references remain.

## Left undone

- Other features' separate demo data remains in place under their existing scope.
