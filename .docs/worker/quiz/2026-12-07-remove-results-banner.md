# Bỏ banner kết quả quiz ở đầu danh sách

`QuizList` nhận danh sách quiz, filter và tiến độ. Component trả về danh sách không có banner lỗi chung và bỏ callback thử lại của banner. Trạng thái từng quiz và thông báo khi filter Done không có dữ liệu vẫn dùng tiến độ hiện có.

`ChapterActivityList` render `QuizList` với dữ liệu hiện có và bỏ prop thử lại của QuizList. Cơ chế làm mới khi màn hình focus lại dùng Expo Router như trước.

Kiểm tra bằng typecheck, lint và git diff check.
