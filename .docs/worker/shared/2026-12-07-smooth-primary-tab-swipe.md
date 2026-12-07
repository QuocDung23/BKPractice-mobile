# Phản hồi khi vuốt giữa các tab chính

Date: 2026-12-07

## What was done

- Cập nhật `src/components/navigation/primary-tab-screen.tsx` để nội dung dịch theo thao tác kéo ngang. Thanh tab đứng yên và chuyển cảnh stack hiện tại tiếp tục chạy khi chuyển tab.
- Thêm ngưỡng vận tốc cho thao tác hất nhanh, lực cản ở biên và hiệu ứng hồi vị khi hủy. Tôn trọng Reduce Motion.

## Functions

- `createTabSwipe` nhận tab hiện tại, giá trị dịch ngang và cài đặt Reduce Motion. Trả về các handler của PanResponder để nhận diện kéo ngang và điều hướng hoặc hồi vị khi thả.
- `resetDrag` đưa nội dung về vị trí ban đầu bằng spring chạy qua native driver.
- `PrimaryTabScreen` nhận tab, lớp hiển thị và nội dung. Bọc nội dung trong Animated.View, đặt lại vị trí khi màn hình lấy focus và giữ thanh tab bên ngoài vùng chuyển động.

## Technologies used

React Native Animated và PanResponder xử lý phản hồi kéo. Expo Router giữ điều hướng hiện tại. Reanimated cung cấp trạng thái Reduce Motion.

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` pass.
- Kiểm tra handler cho cuộn dọc, kéo ngắn, hất nhanh và vuốt ở biên.

## Left undone

- Chưa xác nhận cảm giác chuyển cảnh trên thiết bị. CoreSimulatorService không truy cập được trong phiên này.

## Tinh chỉnh độ bám tay

- `createTabSwipe` dùng cùng `moveDrag` khi bắt đầu kéo ngang và khi di chuyển. Hàm nhận sự kiện chạm, cập nhật `translateX` từ 0 ở ngưỡng nhận diện và tăng lực cản dần khi gần giới hạn. Ở biên, độ dịch nhỏ hơn.
- `resetDrag` hồi vị bằng spring native giảm chấn. Giữ ngưỡng đổi tab, cuộn dọc và Reduce Motion.
- Kiểm tra tự động ngưỡng kéo, lực cản, đổi tab, hồi vị và Reduce Motion. Typecheck, lint và `git diff --check` đều pass. Chưa xem chuyển động trên thiết bị.

## Vuốt trên UI thread

- `PrimaryTabScreen` dùng Gesture Handler và Reanimated để xử lý kéo ngang trên UI thread. Gesture nhận vuốt ngang, nhường cuộn dọc, hủy khi có nhiều ngón và dùng ngưỡng vận tốc để nhận thao tác hất tay. Hai đầu danh sách có lực cản mạnh hơn.
- `openAdjacentTab` nhận chỉ số và hướng tab kế bên, rồi chuyển cử chỉ đã xác nhận sang Expo Router trên JS thread. Route đích trượt ngắn theo hướng vuốt. Reduce Motion bỏ chuyển động kéo và trượt vào.
- `RootLayout` bọc navigator trong `GestureHandlerRootView`. Các thư viện đã có trong project.
- Typecheck, lint, `git diff --check`, kiểm tra logic cử chỉ và biên dịch worklet qua cấu hình Babel của Metro đều pass. Chưa kiểm tra trực quan trên thiết bị.
