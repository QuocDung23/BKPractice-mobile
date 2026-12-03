# Show Quiz Difficulty in Chapter List

Date: 2026-12-01
Spec: .docs/pm/specs/learning/quiz/spec.md (Approved)
Plan: .docs/pm/specs/learning/quiz/plan.md

## What was done

- `src/domain/quiz/quiz.ts` — added the Quiz difficulty type and exposed a difficulty map beside chapter quiz progress.
- `src/domain/quiz/index.ts` — exported the difficulty type through the domain's public barrel.
- `src/lib/quiz/quiz-repository.ts` — reads the optional difficulty enum from the existing learner quiz detail endpoint.
- `src/hooks/quiz/use-quiz-data.ts` — loads each quiz difficulty alongside progress; difficulty endpoint failures do not invalidate progress results.
- `src/components/quiz/quiz-list.tsx` — renders bold Dễ/Trung bình/Khó chips before attempt status, uses a balanced two-line equals mark for quizzes with no attempts, differentiates the three state colors and icon sizes, adds press feedback, hides “Chưa làm” visually while retaining accessible status, and tolerates cached progress state created before the difficulty map was added.
- `.docs/pm/specs/learning/quiz/spec.md`, `plan.md`, and `tasks.md` — documented and tracked the chapter list requirement.

## Functions

### `readDifficulty` — `src/lib/quiz/quiz-repository.ts`

- What it does: validates the server enum and maps absent or unknown values to `null`.
- Input: an unknown API value.
- Output: `QuizDifficulty | null`.
- Why it is written this way: the list only shows an authoritative server value and never infers a difficulty.

### `getDifficulty` — `src/lib/quiz/quiz-repository.ts`

- What it does: reads the published quiz details and returns its difficulty.
- Input: access token and quiz ID.
- Output: `Promise<QuizDifficulty | null>`.
- Why it is written this way: chapter quiz entries only contain ID and title; the existing learner detail endpoint supplies difficulty.

### `loadQuizProgress` — `src/hooks/quiz/use-quiz-data.ts`

- What it does: loads progress and difficulty for chapter quiz IDs in parallel.
- Input: access token and quiz IDs.
- Output: quiz progress collection with an independent difficulty map.
- Why it is written this way: an unavailable difficulty request should not hide quiz progress or block the list.

### `QuizList` — `src/components/quiz/quiz-list.tsx`

- Props: quizzes, progress request, and retry action.
- Renders: server-provided difficulty as a compact localized chip on each chapter quiz card.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Existing learner quiz detail API | Quiz repository | Supplies difficulty when the chapter response only supplies quiz ID and title. |
| React Native `Text` | Quiz list card | Renders the difficulty chip consistently on iOS and Android. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- `.docs/pm/specs/learning/quiz/spec.md` still records the separate open question about sources for global Assigned and Practice tabs; this change covers quizzes shown in a course chapter.
