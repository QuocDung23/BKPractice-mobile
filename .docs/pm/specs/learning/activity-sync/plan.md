# Kế hoạch — Mobile activity API

Trạng thái: Approved. Ngày: 2026-12-05.

## Thiết kế

1. Theo kiến trúc mobile, bổ sung model/interface activity tối thiểu ở `src/domain/home`; adapter `src/lib/home` dùng `fetchLearning`, xác thực response tại biên HTTP theo convention hiện có. Không thêm thư viện hoặc tính quy tắc server trên client.
2. Hook `src/hooks/home` dùng mẫu `useLearningRequest` hiện có để gọi repository, quản lý loading/error/retry và gắn request với phiên. Làm mới khi Home focus lại, khi qua nửa đêm Việt Nam trong lúc mở, và sau hoàn thành theo luồng hiện hữu; tránh lần gọi kép khi focus đầu. Không optimistic cộng activity.
3. `src/components/home/home-view.tsx` lấy streak và 30 ngày cuối từ hook, thay dải ngày demo; ô accessible cho ngày và tổng count. Dùng ngưỡng màu hiện có nếu phù hợp, không dựng breakdown.
4. Rà `HomeData` và `createDemoHomeData`, chỉ gỡ trường demo activity khi không còn caller. Kiểm cache/reset theo tài khoản; giữ các thẻ Home khác.
5. Trước khi dùng API Expo/React Native mới, đọc docs theo SDK và AGENTS.md. Tái sử dụng convention/exports hiện có.

## Kiểm tra

Kiểm parser/repository/hook/UI với 365 ngày, 30 ngày cuối, 0, lỗi/401/retry, focus/nửa đêm, đổi tài khoản, timezone khác và dữ liệu đến trễ. Kiểm giao diện iOS/Android; chạy `npx tsc --noEmit`, `npm run lint` và test phù hợp, ghi work note theo workflow.
