# UI dùng chung cho card học tập

## Thay đổi

- `components/ui/pressable-card.tsx` và barrel UI cung cấp khung nền, viền và vai trò trợ năng cho Course Card, Chapter Card, Problem Row, Quiz List Card và hàng quiz trong Chapter.
- `components/ui/difficulty-badge.tsx` chia sẻ màu độ khó giữa Problem Row và Quiz List. Kiểu dáng theo màn và nhãn tiếng Việt của quiz được giữ.
- Các màn tiếp tục xử lý điều hướng, dữ liệu và trạng thái riêng như hiện tại.

## Component

- `PressableCard` nhận props nhấn, trợ năng, nội dung và class bố cục, trả về một Pressable duy nhất.
- `DifficultyBadge` nhận độ khó và kiểu hiển thị, trả về badge theo kích thước hiện có.
- `CourseCard`, `ChapterCard`, `ProblemRow`, `QuizListCard` và `QuizList` giữ props và nội dung hiện có, dùng khung card chung ở điểm nhấn.

## Công nghệ

Tái dùng React Native Pressable và NativeWind để giữ theme và hiệu ứng nhấn.

## Kiểm tra

Typecheck, lint và git diff check. Chưa đối chiếu giao diện trên thiết bị.

## Vị trí constant

Chuyển `DIFFICULTY_BADGES` từ `QuizList` sang `src/components/quiz/constant.ts`. `QuizList` import lại bảng nhãn và độ khó từ cùng module.

## Bỏ khung card sau phản hồi

Gỡ `PressableCard` và export tương ứng. `CourseCard`, `ChapterCard`, `ProblemRow`, `QuizListCard` và `QuizList` trả về Pressable trực tiếp với các props nhấn, nhãn trợ năng và lớp nền, viền như trước. `DifficultyBadge` vẫn dùng chung.
