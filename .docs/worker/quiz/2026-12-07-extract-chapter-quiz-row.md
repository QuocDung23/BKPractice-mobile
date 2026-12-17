# Tách hàng quiz trong Chapter

- `QuizList` nhận danh sách, filter và tiến độ. Component lọc quiz và trả về danh sách hàng hoặc thông báo rỗng.
- `ChapterQuizRow` nhận quiz, độ khó, tiến độ và cờ tải hoặc lỗi. Component trả về ActivityCard kèm badge, icon và điểm cao nhất như trước.
- `getQuizStatusBadge` nhận dữ liệu tiến độ và cờ tải hoặc lỗi, trả về nhãn cùng lớp màu hoặc null. Giữ thứ tự ưu tiên khi quiz đã hoàn thành có lượt mới đang làm.

Tái dùng React Native, Expo Router, Expo Symbols và ActivityCard hiện có. Typecheck, lint, git diff check và assert cho các nhánh trạng thái đều qua. Chưa kiểm tra trên thiết bị.

## Rút gọn giao diện component

`ChapterQuizRow` nhận hai props `quiz` và `progress`, tự đọc dữ liệu theo ID. `QuizList` chỉ truyền hai giá trị đã có. `getQuizStatusBadge` nhận tiến độ quiz, trạng thái request và cờ thiếu dữ liệu. Hàng quiz dùng một giá trị điểm đã làm tròn cho hiển thị và đọc trợ năng, giữ cả điểm 0. Kiểm tra các nhánh trạng thái bằng assert.
