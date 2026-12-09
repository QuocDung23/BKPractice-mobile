# Bố cục card hoạt động dùng chung

`src/components/ui/activity-card.tsx` export qua barrel UI. `ActivityCard` nhận nội dung chính, phần đầu và cuối tùy chọn, lớp bố cục và props nhấn. Component trả về một hàng với vùng nội dung co giãn. Phần đầu hoặc cuối vắng mặt không tạo phần tử giữ chỗ.

`ChapterCard` truyền nội dung chapter và chevron. `ProblemRow` truyền icon trạng thái, nội dung bài và chevron. `QuizList` dùng ActivityCard cho từng quiz với icon và nội dung quiz, giữ điểm cao nhất cùng hàng badge. Ba component giữ inputs, nội dung và điều hướng hiện có. Dùng React Native và NativeWind để giữ bố cục và phản hồi nhấn.

Kiểm tra bằng typecheck, lint và git diff check. Chưa đối chiếu giao diện trên thiết bị.
