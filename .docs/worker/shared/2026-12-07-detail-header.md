# Header dùng chung cho Chapter và Problem

Ngày 2026-12-07. Phạm vi theo bố cục đã duyệt trong hội thoại và plan của Chapter, Problem.

## Thay đổi

- `src/components/ui/detail-header.tsx` thêm thanh tiêu đề dùng chung. `src/components/ui/index.ts` export component.
- `src/components/chapters/chapter-detail-header.tsx` thay thanh tiêu đề, giữ phần nội dung chapter bên dưới.
- `src/components/problems/problem-detail-view.tsx` dùng thanh tiêu đề ở nhánh tải, lỗi và có dữ liệu.

## Component

- `DetailHeader` nhận tiêu đề, callback Back, nhãn trợ năng và thao tác tùy chọn bên phải. Trả về một thanh tiêu đề có vùng chạm Back 44 × 44 và giới hạn hai dòng.
- `ChapterDetailHeader` nhận chapter và các props điều khiển hiện có. Trả về header dùng chung và phần mô tả, thống kê, tab và bộ lọc riêng của chapter.
- `ProblemDetailView` nhận ID hoặc slug. Trả về màn chi tiết với header dùng chung cho cả hai nhánh hiển thị. Nút Submission history vẫn vô hiệu hóa khi hiện tên bài.

## Công nghệ

React Native và NativeWind cho bố cục và theme hiện có. Expo Symbols hiển thị icon theo nền tảng. Callback Back tiếp tục dùng điều hướng đã có tại màn gọi.

## Kiểm tra

- `npx tsc --noEmit` qua.
- `npm run lint` qua.
- `git diff --check` qua.
- Chưa xem trực tiếp trên thiết bị, đặc biệt với tiêu đề dài và cỡ chữ trợ năng.
