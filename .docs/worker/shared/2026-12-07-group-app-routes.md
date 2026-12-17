# Gom route Expo Router theo module

Date: 2026-12-07

## What was done

- Chuyển 18 route trong `src/app` vào `(auth)`, `(courses)`, `(onboarding)`, `(problems)`, `(profile)`, `(quiz)` và `(ranking)`. Giữ nguyên nội dung các file route.
- Cập nhật tên screen trong `src/components/navigation/root-navigation.tsx` theo cây route mới. Triển khai trực tiếp theo yêu cầu.

## Functions

### `AppNavigator` — `src/components/navigation/root-navigation.tsx`

- Đọc route hiện tại từ segment đầu tiên ngoài nhóm để giữ nguyên logic bảo vệ route và chuyển hướng theo phiên đăng nhập.
- Component không nhận props và trả về cây điều hướng cùng lớp hiển thị trạng thái kiểm tra phiên.

## Technologies used

Expo Router route groups giữ nguyên URL khi chuyển route vào thư mục module. TypeScript và ESLint kiểm tra mã nguồn.

## Checks

- `npx tsc --noEmit` và `npm run lint` đều pass.
- Đối chiếu cây do Expo Router sinh với cây cũ. Cả 20 route giữ nguyên URL và nội dung. Các tên screen trong stack khớp cây mới, cấu hình stack giữ nguyên.

## Left undone

- Chưa chạy thử luồng điều hướng trên thiết bị hoặc simulator.

## Cập nhật thứ tự khai báo màn hình

- Sắp xếp các khai báo trong `AppNavigator` theo quyền truy cập và module. Đưa route đổi mật khẩu lên đầu nhóm cần đăng nhập, sau Home.
- Khai báo tường minh route preview sau khối bảo vệ, tại vị trí tương ứng với route trước đây được Expo Router tự đăng ký. Giữ logic kiểm tra phiên và tùy chọn từng màn hình.
- Đối chiếu đủ 20 khai báo với `src/app`. Typecheck, lint và `git diff --check` đều pass.
