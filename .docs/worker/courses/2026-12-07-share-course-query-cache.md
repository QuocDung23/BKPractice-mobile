# Dùng chung cache khóa học giữa Home và Courses

Date: 2026-12-07  
Spec: .docs/pm/specs/learning/courses/spec.md (Approved), .docs/pm/specs/learning/home/spec.md (Approved)  
Plan: .docs/pm/specs/learning/courses/plan.md, .docs/pm/specs/learning/home/plan.md

## What was done

- Thêm TanStack React Query bằng Expo. QueryClient dùng bộ nhớ trong phiên, tách dữ liệu theo tài khoản và dọn cache khi rời tài khoản.
- Dùng chung danh sách và tiến độ khi điều hướng. Chỉ prefetch trang đầu khi nhấn `All courses` hoặc kiểm tra dữ liệu đã cũ khi màn hình focus.
- Giữ thứ tự khóa trên Home trong lần xem hiện tại. Thẻ Courses dành chỗ cố định tối thiểu cho nhãn và tiến độ trong lúc tải.

## Functions

- `RootNavigation` và `AppNavigator` trong `src/components/navigation/root-navigation.tsx` tạo QueryClient dùng chung và dọn dữ liệu khóa học khi tài khoản thay đổi. Hai component không nhận props và render cây điều hướng.
- `getCourseListOptions` trong `src/hooks/courses/use-published-courses.ts` nhận ID tài khoản, token, trang và từ khóa rồi tạo cấu hình query dùng chung cho hook đọc và prefetch. Dữ liệu được coi là mới trong 60 giây.
- `usePublishedCourses` nhận trang và từ khóa, trả trạng thái dữ liệu và callback retry. Khi focus, cache còn mới được dùng ngay và cache cũ có thể được làm mới.
- `usePrefetchPublishedCourses` trả callback làm nóng cache trang đầu dựa vào phiên hiện tại. Callback dùng cùng khóa với hook đọc.
- `useCourseActivity` trong `src/hooks/courses/use-course-activity.ts` nhận danh sách khóa và cờ kích hoạt. Hook trả tiến độ theo ID và trạng thái lỗi từng phần. Tiến độ mở chung giữa các màn được coi là mới trong 30 giây.
- `usePrioritizedCourses` trong `src/hooks/courses/use-prioritized-courses.ts` không nhận tham số, trả trang khóa học đã ưu tiên và callback thử lại. Lần tải đầu đợi kết quả tiến độ trước khi hiển thị danh sách, sau đó giữ thứ tự trong lần focus hiện tại.
- `HomeCourses` trong `src/components/home/home-courses.tsx` không nhận props. Component hiển thị vùng tải, danh sách khóa và prefetch khi nhấn liên kết `All courses`.
- `CourseCard` trong `src/components/courses/course-card.tsx` nhận khóa học và tiến độ tùy chọn. Component dùng cùng vùng bố cục cho trạng thái tải và đã tải.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TanStack React Query | Hooks khóa học | Dùng lại dữ liệu và request đang chạy giữa các màn hình. |
| Expo Router | Hooks khóa học | Kiểm tra dữ liệu khi focus và giữ thứ tự Home trong lần xem. |

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.
- Kiểm tra query danh sách với QueryClient thật và session giả lập cho prefetch dùng chung request, tách theo khóa và tài khoản, cùng việc dọn cache.

## Left undone

- Chưa đo độ mượt và số request trên iPhone hoặc Android. Lần tải chưa có cache vẫn dùng API tiến độ riêng cho mỗi khóa.
