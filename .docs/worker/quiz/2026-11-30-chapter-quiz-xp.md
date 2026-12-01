# XP trong kết quả Quiz của Chapter

Date: 2026-11-30
Spec: .docs/pm/specs/learning/quiz/spec.md (Approved)
Plan: .docs/pm/specs/learning/quiz/plan.md

## What was done

- `src/domain/quiz/quiz.ts` thêm trường `xpAwarded` vào kết quả lượt làm.
- `src/lib/quiz/quiz-repository.ts` đọc XP từ response finish và result.
- `src/components/quiz/quiz-result-view.tsx` hiển thị XP của lượt làm khi mở kết quả.

## Functions

- `readSummary` trong quiz repository nhận JSON chưa kiểm tra và trả `QuizAttemptSummary`. Chỉ chấp nhận 0, 10, 20 hoặc 30 để response thiếu hoặc sai không thành 0 XP.
- `QuizResultView` không có props, đọc attempt theo route và trả giao diện kết quả. Giá trị XP lấy từ summary đã kiểm tra.

## Technologies used

- TypeScript giới hạn các giá trị XP hợp lệ. React Native và NativeWind dùng lại bố cục và màu của màn kết quả.

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed

## Left undone

- Chưa kiểm tra trên thiết bị với backend thật. Màn Quizzes tổng quát nằm ngoài phạm vi đã chốt.
