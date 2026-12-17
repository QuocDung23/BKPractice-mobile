# Dùng FlatList cho danh sách khóa học

Date: 2026-12-07  
Spec: .docs/pm/specs/learning/courses/spec.md (Approved)  
Plan: .docs/pm/specs/learning/courses/plan.md

## What was done

- `src/components/courses/courses-view.tsx` dùng FlatList cho thẻ khóa học và giữ tìm kiếm, bộ lọc, trạng thái tải/lỗi, cảnh báo tiến độ và phân trang.

## Functions

### `CoursesView` trong `src/components/courses/courses-view.tsx`

- Component không nhận props và render màn Courses từ dữ liệu và trạng thái hiện có.
- FlatList render thẻ theo vùng cuộn, dùng ID khóa học làm key và giữ liên kết giữa thẻ với tiến độ.
- Cảnh báo nằm ở đầu danh sách, trạng thái rỗng và lỗi dùng phần nội dung rỗng, phân trang nằm cuối danh sách.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native FlatList | CoursesView | Giới hạn số thẻ render cùng lúc khi danh sách dài. |

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.

## Left undone

- Chưa kiểm tra giao diện và đo độ mượt trên thiết bị iOS hoặc Android.
