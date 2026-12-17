# Hiệu ứng khi đổi bộ lọc

Date: 2026-12-07

## What was done

- Thêm hiệu ứng hiện dần 180 ms cho vùng danh sách trong `src/components/courses/courses-view.tsx`, `src/components/problems/problem-list-view.tsx` và `src/components/chapters/chapter-detail-view.tsx`.
- Giữ nguyên logic lọc, hành vi phân trang và cấu trúc danh sách. Áp dụng Reduce Motion.

## Functions

- `useFilterTransition` trong `src/hooks/use-filter-transition.ts` nhận bộ lọc hiện tại và trả về animated style cho opacity. Hiệu ứng chỉ bắt đầu khi giá trị bộ lọc đổi.
- `CoursesView` và `ProblemListView` gắn style vào vùng danh sách tương ứng. `ChapterDetailView` nhận props chương và tiến độ hiện có, gắn style vào vùng danh sách bài tập và quiz của chương.

## Technologies used

Reanimated cập nhật opacity trên vùng cuộn hiện có để giữ nguyên vòng đời danh sách.

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.

## Left undone

- Chưa xem hiệu ứng trên thiết bị hoặc simulator.

## Tăng độ rõ của hiệu ứng

- Cập nhật `useFilterTransition` để kết hợp opacity từ 35% lên 100% và dịch dọc 12 dp trong 240 ms. Hook nhận thêm tín hiệu kết quả sẵn sàng.
- `CoursesView` và `ProblemListView` chạy hiệu ứng khi kết quả lọc đã tải. `ChapterDetailView` tiếp tục cập nhật ngay khi đổi bộ lọc cục bộ.
- Typecheck, lint và `git diff --check` đều pass. Chưa xem hiệu ứng trên thiết bị.

## Chuyển động kiểu Motion

- `FilterControl` trong `src/components/ui/filter-control.tsx` đo vị trí và kích thước các chip. Nền chọn dùng spring để trượt và đổi kích thước theo chip mới, kể cả khi nhóm chip xuống dòng.
- `ProblemListView` dùng chung `FilterControl` với kiểu pill hiện có. `useFilterTransition` chuyển danh sách bằng spring, vẫn đợi kết quả tải xong khi cần.
- Reanimated giữ hỗ trợ Reduce Motion. Typecheck, lint và `git diff --check` đều pass. Chưa xem hiệu ứng trên thiết bị.

## Áp dụng cho nút Problems và Quizzes trong chương

- `ChapterDetailHeader` dùng lại `FilterControl` cho hai tab nội dung. `FilterControl` nhận nhãn tùy chọn để hiển thị tên tab mà vẫn truyền đúng ID khi chọn.
- `ChapterDetailView` đưa cả tab và bộ lọc vào khóa transition, nên kết quả có hiệu ứng khi đổi Problems và Quizzes dù cả hai cùng dùng All. Giữ hành vi đặt lại vị trí cuộn khi đổi tab.
- Typecheck, lint và `git diff --check` đều pass. Chưa xem hiệu ứng trên thiết bị.

## Dùng chung cấu hình chuyển động

- Đưa thông số Reanimated vào `src/lib/selection-spring.ts`. `FilterControl`, `BottomNavigation` và `useFilterTransition` cùng dùng lò xo của thanh tab hiện tại, gồm Reduce Motion.
- Xóa ba khối cấu hình riêng. Các component và hook tiếp tục sở hữu giá trị chuyển động riêng vì vùng chọn và danh sách nhận đầu vào khác nhau.
- Typecheck, lint và `git diff --check` đều pass. Chưa kiểm tra trực quan trên thiết bị.
