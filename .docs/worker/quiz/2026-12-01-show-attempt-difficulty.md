# Hiển thị độ khó Quiz

Date: 2026-12-01
Spec and plan: .docs/pm/specs/learning/quiz/ (Approved)

## What was done

- `src/domain/quiz/quiz.ts` thêm độ khó vào model lượt làm.
- `src/lib/quiz/quiz-repository.ts` đọc độ khó từ response lượt làm.
- `src/components/quiz/quiz-question-view.tsx` và `quiz-result-view.tsx` hiện nhãn Dễ, Trung bình hoặc Khó.

## Functions

- `readAttempt` nhận response chưa kiểm tra, trả `QuizAttempt` với độ khó hợp lệ hoặc null để giữ khả năng đọc dữ liệu thiếu trường này.
- `QuizQuestionView` và `QuizResultView` nhận dữ liệu qua route hiện tại, trả giao diện có nhãn theo revision của lượt làm.

## Technologies used

- TypeScript kiểm tra enum. React Native và NativeWind hiển thị nhãn theo giao diện hiện có.

## Checks

- Typecheck, lint và diff check đều qua.

## Left undone

- Chưa kiểm tra trên simulator. API danh sách Chapter chỉ trả ID và tên Quiz.
