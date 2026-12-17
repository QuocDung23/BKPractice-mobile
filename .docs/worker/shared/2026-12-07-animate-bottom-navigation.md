# Hiệu ứng chọn tab trên thanh điều hướng Home

Date: 2026-12-07

## What was done

- `src/components/navigation/bottom-navigation.tsx` giữ dock dùng chung và thêm nền mint trượt giữa bốn tab khi chuyển màn hình.
- `src/components/navigation/primary-tab-screen.tsx` truyền tab nguồn khi vuốt để nền có cùng điểm bắt đầu như khi bấm.

## Functions

- `BottomNavigation` nhận tab đang chọn, đọc tab nguồn tùy chọn từ route và đo chiều rộng hàng tab. Component hiển thị nền chọn với spring chạy trên transform, đồng thời giữ bố cục, biểu tượng và nhãn điều hướng.
- `createTabSwipe` nhận tab hiện tại và các tùy chọn phản hồi kéo hiện có. Handler truyền tab nguồn khi điều hướng đến tab kế bên.

## Technologies used

Expo Router truyền tab nguồn giữa các màn hình. Reanimated dùng spring có giảm chấn và Reduce Motion để di chuyển nền chọn trên trục ngang.

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.

## Left undone

- Chưa kiểm tra trực quan chuyển động trên thiết bị hoặc simulator.

## Sửa nhịp chuyển tab

- `getTabOptions` trong `root-navigation.tsx` nhận params của route và trả về fade 160 ms khi chuyển từ tab chính khác. Reduce Motion đổi màn hình tức thì. Các route khác tiếp tục dùng cấu hình hiện hành.
- `BottomNavigation` dùng cùng tab nguồn trước và sau khi đo layout để tránh nháy nền chọn. Thay đổi chiều rộng sau lần đo đầu chỉ cập nhật khoảng dịch chuyển, không phát lại lò xo.
- `createTabSwipe` và thao tác bấm tab dùng chung tham số `tabFrom`. Bỏ tham số hướng trượt cũ.
- Typecheck, lint và `git diff --check` đều pass. Chưa kiểm tra trực quan trên thiết bị.

## Giảm độ trễ khi đổi tab

- `getTabOptions` bỏ fade 160 ms giữa bốn tab chính. Các lần mở route ngoài luồng đổi tab tiếp tục dùng chuyển cảnh mặc định.
- `BottomNavigation` bắt đầu spring theo vị trí tab ngay khi cập nhật route. Số đo hàng tab chỉ dùng để hiển thị khoảng dịch chuyển, không chặn thời điểm bắt đầu spring.
- Typecheck, lint và `git diff --check` đều pass. CoreSimulatorService từ chối kết nối nên chưa đo được độ trễ trên thiết bị.

## Giữ dock liên tục khi chuyển tab

- `AppNavigator` trong `src/components/navigation/root-navigation.tsx` đọc pathname và hiển thị một dock phía ngoài Stack cho bốn route tab chính khi đã đăng nhập.
- `PrimaryTabScreen` giữ xử lý kéo ngang và phần nội dung, bỏ bản dock từng màn hình.
- `BottomNavigation` giữ giá trị vị trí hiện tại qua các lần đổi tab. Khi bấm, spring bắt đầu trước lệnh điều hướng. Khi route đổi sau cử chỉ vuốt, spring chuyển từ vị trí hiện tại sang tab mới. Màn danh sách quiz tiếp tục dùng dock riêng khi cần.
- Typecheck, lint và `git diff --check` đều pass. Chưa kiểm tra trực quan trên thiết bị.
