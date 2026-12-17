# Dọn code animation điều hướng và bộ lọc

Date: 2026-12-07

## What was done

- `FilterControl` dùng một prop `variant` cho ba kiểu hiện có và dùng ID làm key. Cập nhật điểm gọi trong ChapterDetailHeader và ProblemListView.
- `PrimaryTabScreen` suy ra hướng trượt vào từ thứ tự tab hiện có. Mốc vuốt chỉ dùng để nhận diện lần chuyển mới.
- `BottomNavigation` bắt đầu spring khi bấm và bỏ qua lệnh lặp khi route xác nhận đúng tab đích. Bấm tab xóa mốc vuốt cũ.
- `RootNavigation` sở hữu GestureHandlerRootView để layout route chỉ render module điều hướng.

## Functions

- `moveIndicator` nhận index đích, đổi mục tiêu spring khi cần và trả về void.
- `openAdjacentTab` nhận index tab kế bên và điều hướng bằng mốc vuốt. Component đích suy ra hướng từ tab nguồn.

## Technologies used

Expo Router, Gesture Handler và Reanimated đang có trong dự án. Giữ spring dùng chung và Reduce Motion.

## Checks

- Typecheck, lint và `git diff --check` đều pass.
- Kiểm tra tự động route, hướng trượt, bấm tab, Reduce Motion và biên dịch worklet qua Babel của Metro.

## Left undone

- Chưa xác nhận trực quan trên thiết bị hoặc simulator.
