# Remove mock data from Home

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md

## What was done

- `src/components/home/home-view.tsx`: ngừng dùng dữ liệu Home demo, hiển thị tên từ profile, giữ activity, khóa học và quiz đang làm từ nguồn thật; bỏ thông báo và các thẻ chưa có nguồn dữ liệu được xác nhận. Hiển thị trạng thái danh sách khóa học rỗng.
- Giữ `useHomeData` và dữ liệu demo liên quan vì màn hình assignment, problem và quiz khác còn dùng; Home không còn gọi chúng.

## Functions

### `HomeView` - `src/components/home/home-view.tsx`
- What it does: hiển thị Home dùng profile và các nguồn learning hiện có.
- Input: không có props; nhận dữ liệu từ các hook profile, activity, khóa học và quiz.
- Output: giao diện Home và trạng thái loading, lỗi hoặc rỗng tương ứng.
- Why it is written this way: tránh trình bày dữ liệu mẫu như dữ liệu thật và không suy đoán hợp đồng API chưa được xác nhận. Điều hướng phiên do RootNavigation bảo vệ.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native, Expo Router | Home | Giữ giao diện và điều hướng hiện có. |
| TypeScript | Home | Kiểm tra các thay đổi và caller. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- Chưa kiểm tra với backend thật hoặc trên thiết bị iOS/Android.
- Các màn hình khác vẫn dùng dữ liệu demo riêng; không nằm trong yêu cầu Home.
- Quiz đề xuất, tiến độ tuần, assignment, thành tích và thông báo cần hợp đồng và quy tắc dữ liệu thật trước khi nối trở lại.
