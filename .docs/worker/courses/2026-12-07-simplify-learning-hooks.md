# Rà soát hooks và rút gọn luồng tải khóa học

Date: 2026-12-07  
Spec: .docs/pm/specs/learning/courses/spec.md (Approved)  
Plan: .docs/pm/specs/learning/courses/plan.md

## What was done

- Rà toàn bộ 25 file trong `src/hooks`, gồm auth, courses, home, learning, problems, quiz, ranking và submissions.
- Rút gọn đầu vào tải tiến độ, xử lý trạng thái query, và mã dựng kết quả request. Giữ kết quả cache khi lỗi tạm thời và bỏ tiến độ đã cache của khóa nếu server trả 401, 403 hoặc 404.
- Cập nhật cả ba nơi gọi hook tiến độ. Màn chi tiết truyền thẳng ID khóa thay vì dựng một bản tóm tắt khóa chỉ để đọc lại ID.

## Functions

- `useCourseActivity` trong `src/hooks/courses/use-course-activity.ts` nhận danh sách ID khóa học, tự loại trùng và trả trạng thái cùng tiến độ từng khóa. Danh sách ID rỗng không sinh query. Thao tác làm mới chỉ áp dụng cho ID thuộc màn hiện tại.
- `usePrioritizedCourses` trong `src/hooks/courses/use-prioritized-courses.ts` trả danh sách Home đã ưu tiên và giữ thứ tự trong lần focus hiện tại. Trường hợp rỗng dùng chung cách dựng dữ liệu thành công và đúng callback retry.
- `usePublishedCourses` trong `src/hooks/courses/use-published-courses.ts` nhận trang và từ khóa, trả dữ liệu cache hoặc trạng thái tải/lỗi kèm retry. Dùng các nhánh rõ ràng để dễ kiểm tra lỗi quyền và ranh giới phiên.
- `useLearningRequest` trong `src/hooks/learning/index.ts` giữ nguyên đầu vào và đầu ra. Dùng chung metadata request cho kết quả thành công và lỗi, và tách riêng các nhánh idle, kết quả hợp lệ và loading.
- `CoursesView` trong `src/components/courses/courses-view.tsx` và `CourseDetailView` trong `src/components/courses/course-detail-view.tsx` truyền ID thật vào hook tiến độ. CoursesView không có props. CourseDetailView nhận ID khóa và ID chương tùy chọn.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React và TypeScript | Hooks đọc dữ liệu | Giữ hợp đồng trạng thái và kiểm soát dữ liệu theo phiên. |
| TanStack Query hiện có | Hooks Courses | Tiếp tục chia sẻ cache và chỉ làm mới các khóa cần thiết. |

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.
- Assertion giả lập cho danh sách rỗng, ID trùng, phạm vi refetch, cache khi lỗi 403 và 500, cũng như refresh, đổi khóa, đổi tài khoản và đăng xuất ở hook dùng chung.

## Left undone

- Chưa đo runtime trên iOS hoặc Android. Giữ cách điều phối phiên auth, thao tác ghi Quiz và polling submission vì mỗi luồng có vòng đời riêng.
