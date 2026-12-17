# Cập nhật animation Bytey từ Figma

Date: 2026-12-07  
Phạm vi được xác nhận trực tiếp trong phiên làm việc, theo yêu cầu triển khai ngay.

## What was done

- `assets/images/bytey/` lưu năm GIF gốc của Splash, Learn, Practice, Grow và Sign In cùng năm PNG lấy từ frame đầu. Giữ nguyên nội dung GIF, gồm chín frame trên mỗi ảnh.
- `src/components/ui/bytey-mascot.tsx` và `src/components/ui/index.ts` thêm component hiển thị Bytey cho onboarding và xác thực.
- `src/components/onboarding/splash-view.tsx`, `src/components/onboarding/onboarding-view.tsx` và `src/components/auth/sign-in-view.tsx` thay placeholder bằng Bytey và chỉnh kích thước vùng ảnh.
- Bảng mascot Figma `556:14` là tài liệu tham chiếu của năm màn.

## Functions

### `ByteyMascot` trong `src/components/ui/bytey-mascot.tsx`

- Nhận mã pose và style kích thước, trả về ảnh trang trí cục bộ.
- Giữ crop Figma của Learn và Practice, đổi sang PNG khi Reduce Motion được bật và gỡ listener khi unmount.

### `SplashView` trong `src/components/onboarding/splash-view.tsx`

- Trả về màn Splash với Bytey cưỡi tên lửa. Tính kích thước ảnh theo chiều rộng màn hình và tỷ lệ asset.

### `OnboardingView` trong `src/components/onboarding/onboarding-view.tsx`

- Trả về ba bước onboarding và chọn GIF theo bước hiện tại. Callback `onLayout` nhận kích thước khung ảnh để giữ đúng tỷ lệ pose khi khung thay đổi.

### `SignInView` trong `src/components/auth/sign-in-view.tsx`

- Trả về form đăng nhập với Bytey vẫy tay trong header.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Expo Image | `ByteyMascot` | Hiển thị GIF và PNG cục bộ, hỗ trợ vị trí crop. |
| React Native AccessibilityInfo | `ByteyMascot` | Theo dõi tùy chọn Reduce Motion trên thiết bị. |
| Figma MCP | Asset Bytey | Lấy GIF gốc và thông số khung ảnh của từng màn. |

## Checks

- `npx tsc --noEmit` đạt.
- `npm run lint` đạt.
- `npx expo export --platform all --output-dir /private/tmp/bkpractice-bytey-export` đạt cho iOS, Android và web. Đã so khớp nội dung năm GIF đóng gói với asset gốc và kiểm tra đủ năm PNG.
- `git diff --check` đạt.

## Left undone

- Chưa xác minh phát GIF trên giao diện đang chạy. Bản app chưa được cài trên simulator iOS hiện tại, còn công cụ điều khiển trình duyệt không có quyền truy cập Chrome.
