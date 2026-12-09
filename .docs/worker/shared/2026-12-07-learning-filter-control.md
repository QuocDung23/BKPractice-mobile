# Bộ lọc dùng chung cho Courses và Chapter

Ngày 2026-12-07. Phạm vi đã duyệt trong hội thoại.

## Thay đổi

- `src/stores/learning-filters.ts` lưu bộ lọc Courses và lựa chọn riêng cho từng tab của mỗi Chapter trong bộ nhớ app.
- `src/components/ui/filter-control.tsx` và barrel UI cung cấp nút và bảng lựa chọn dùng chung.
- `src/components/courses/courses-view.tsx` nối bộ lọc tiến độ với store và đưa danh sách về trang đầu khi chọn.
- `src/components/chapters/chapter-detail-view.tsx`, `chapter-detail-header.tsx`, `chapter-activity-list.tsx` và `constant.ts` dùng bộ lọc theo chapter và tab, giữ Problems và Quizzes luôn hiện và bỏ phần chuyển cảnh vốn thay tab bằng các lựa chọn lọc.

## Component và hành động

- `FilterControl` nhận nhãn, danh sách lựa chọn, giá trị, callback và nội dung cùng hàng nếu có. Trả về nút và bảng lọc mở ngay trong màn, tự đóng khi chọn.
- `CoursesView` đọc lựa chọn tiến độ từ store và trả về danh sách Courses với bộ lọc chung.
- `ChapterDetailView` nhận dữ liệu chapter và tiến độ. Component đọc lựa chọn của tab đang mở và truyền nó cho header và danh sách hiện có.
- `ChapterDetailHeader` nhận tab, bộ lọc và callback. Trả về header, nội dung tóm tắt, tab và nút lọc.
- `setCourseFilter` cập nhật lựa chọn Courses. `setChapterFilter` nhận ID chapter, tab và lựa chọn, rồi cập nhật riêng mục tương ứng.

## Công nghệ

Dùng Zustand cho lựa chọn trong bộ nhớ app. Dùng React Native, NativeWind và Expo Symbols cho UI đồng bộ theme BKPractice.

## Kiểm tra

- Typecheck, lint và `git diff --check` đều qua.
- Kiểm tra bằng assert rằng lựa chọn Courses, hai tab cùng chapter và chapter khác độc lập.
- Chưa xem trực tiếp trên thiết bị.

## Điều chỉnh bố cục theo phản hồi

- `FilterControl` nhận danh sách, lựa chọn, callback và kiểu chip compact. Component trả về hàng chip dùng chung với kích thước và màu theo bố cục trước đó.
- `CoursesView` hiển thị hàng chip trực tiếp. `ChapterDetailHeader` chuyển giữa hàng tab và hàng chip chung bằng hiệu ứng Reanimated cũ. `ChapterDetailView` giữ trạng thái mở lọc còn các lựa chọn vẫn nằm trong Zustand.
- Typecheck, lint và `git diff --check` đều qua sau khi điều chỉnh. Chưa xem chuyển cảnh trực tiếp trên thiết bị.
