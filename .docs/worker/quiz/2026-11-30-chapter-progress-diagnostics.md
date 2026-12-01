# Chẩn đoán tiến độ Quiz trong Chapter

Date: 2026-11-30
Spec: .docs/pm/specs/learning/quiz/spec.md (Approved)
Plan: .docs/pm/specs/learning/quiz/plan.md

## What was done

- `src/lib/quiz/quiz-repository.ts` ghi tên endpoint và status hoặc mã lỗi trong bản dev. Log không chứa token, ID hay payload.

## Functions

- `getProgress(token, quizId)` trả `Promise<QuizProgress>`. Dùng Promise.allSettled để ghi nhận lỗi của từng API và giữ trạng thái lỗi hiện có.

## Technologies used

- TypeScript và Promise.allSettled để kiểm tra kết quả hai request song song.

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều qua.

## Left undone

- Chưa có log từ phiên simulator để xác định nguyên nhân gốc.
