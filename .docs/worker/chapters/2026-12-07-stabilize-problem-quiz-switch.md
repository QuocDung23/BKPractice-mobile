# Ổn định khi chuyển Problems và Quizzes

Date: 2026-12-07  
Spec: .docs/pm/specs/learning/chapters/spec.md (Approved)  
Plan: .docs/pm/specs/learning/chapters/plan.md

## What was done

- `src/components/chapters/chapter-detail-view.tsx` tải trước tiến độ Quiz khi vào chương, giữ cùng request khi đổi tab, và đặt lại vị trí cuộn cho danh sách mới.
- `src/hooks/quiz/use-quiz-data.ts` giữ kết quả gần nhất trong lúc làm mới cho cùng danh sách Quiz và tài khoản.
- `src/components/quiz/chapter-quiz-row.tsx` dành chiều cao tối thiểu cho dòng nhãn để giảm xê dịch khi dữ liệu về.

## Functions

- `ChapterDetailView` nhận chương, tên khóa học, tiến độ và callback điều hướng/thử lại. Component hiển thị tiêu đề và tab hoạt động. Lần focus đầu dùng request ban đầu, những lần quay về từ màn khác làm mới tiến độ Quiz.
- `useQuizProgress` nhận danh sách ID Quiz và trả trạng thái tiến độ, độ khó và callback thử lại. Request dựa vào ID đã loại trùng nên việc đổi tab không đổi khóa.
- `ChapterQuizRow` nhận Quiz và trạng thái tiến độ. Component hiển thị thẻ điều hướng đến Quiz với vùng nhãn ổn định giữa các trạng thái.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React và hook tải dữ liệu hiện có | Màn chương và hook Quiz | Tải sớm và dùng lại kết quả giữa hai tab trong cùng chương. |
| React Native | Dòng Quiz | Giữ chiều cao tối thiểu cho vùng nhãn. |

## Checks

- `npx tsc --noEmit` và `npm run lint` đều pass.
- Kiểm tra bằng assertion rằng chương rỗng không có khóa request, ID trùng được gộp, các tập ID khác nhau có khóa riêng và tiến độ được giữ khi làm mới.

## Left undone

- Chưa đo độ mượt trên thiết bị. Việc tải trước chuyển các request tiến độ và độ khó Quiz sang lúc vào chương.
