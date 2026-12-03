# Kế hoạch — Submission Result View

Trạng thái: Approved  
Ngày: 2026-12-02  
Spec: [spec.md](./spec.md) — Approved.

## Phương án triển khai

1. **Nối public ID và Problem context vào route:** `src/app/submission-result.tsx` đọc `submissionId` và difficulty bằng Expo Router. Problem detail lấy ID của Submit gần nhất từ `GET /api/submissions/problems/:problemId/status`, rồi truyền ID và difficulty thật từ Problem detail vào route.
2. **Tải detail:** tạo model/repository/hook trong `src/domain/submissions`, `src/lib/submissions`, `src/hooks/submissions`; gọi `GET /api/submissions/${submissionId}` qua HTTP client và luồng phiên hiện có. Validate response ở biên mạng; dùng chính xác `id`, `kind`, `status`, `language`, metadata nullable, `sourceCode`, diagnostics và output.
3. **Cập nhật trạng thái:** khi status là `PENDING`, `QUEUED` hoặc `RUNNING`, refetch detail mỗi 5 giây và dừng khi status terminal hoặc screen unmount. Không thêm socket client cho scope này.
4. **Hiển thị:** cập nhật `src/components/problems/submission-result-view.tsx` để render response thật. Bỏ score và số test đạt/tổng; hiển thị XP cho Submit cuối theo difficulty thật và rule award của backend (10/20/30 cho Easy/Medium/Hard khi ACCEPTED, 0 khi không accepted). Run không nhận XP. Chỉ hiện runtime/memory khi response có giá trị.
5. **Trạng thái Problem:** giữ `problem.solved` từ Progress API và hiển thị nhãn `Solved`/`Not solved` rõ trong Problem list. Không suy ra solved từ có submission.
6. **Nút Results:** luôn giữ nhãn `View result`; nút màu xanh nếu Problem đã solved hoặc status API trả `submissionId`, màu trắng nếu chưa có ID và Problem chưa solved. Chỉ điều hướng khi có ID; lỗi retryable có thể thử lại khi nhấn nút.
7. **Code pane:** dùng `react-native-code-highlighter` theo quyết định sản phẩm hiện tại, truyền nguyên `sourceCode`, `language`, theme tối theo app; bật copy và số dòng nếu API của package hỗ trợ trên SDK. Dùng plain monospace `Text` làm fallback cho language không nhận diện được hoặc khi highlighter không render được.
8. **Kiểm tra:** kiểm tra parser cho `RUN`/`SUBMIT`, nullable fields, status đang chờ/terminal, unknown status, `404`, `401`, network/5xx; xem code dài, copy và scroll trên iOS/Android/Web. Chạy `npx tsc --noEmit`, `npm run lint`; ghi work note sau source changes.

## API mapping

| UI/domain field | Backend detail |
| --- | --- |
| public ID | `id` (UUID) |
| loại | `kind`: `RUN` / `SUBMIT` |
| trạng thái | `status` |
| ngôn ngữ | `language`: `c` / `cpp` / `java` / `python` |
| code pane | `sourceCode` (full source) |
| thông số kết quả | `runtimeMs`, `memoryKb` từ Submission detail — nullable; XP theo difficulty từ Problem context và rule award backend |
| diagnostics | `error: { line?, column?, message }`, `compileOutput` — nullable |
| Run output | `stdout`, `stderr` — chỉ trả cho `RUN` |
| thời điểm | `createdAt`, `updatedAt` (ISO date-time) |
| Problem | `problemId`; `problemTitle` hiện luôn `null` |

`GET /api/submissions/:publicId` yêu cầu access token. Backend lọc theo owner; bản ghi không tồn tại và bản ghi của người khác đều là `404`. Không gọi trực tiếp Submission service.

Problem detail lấy `submissionId` qua endpoint owner-scoped `GET /api/submissions/problems/:problemId/status`; trạng thái `READY` vẫn có thể mang ID của lần Submit gần nhất đã thất bại.

## Ranh giới kiến trúc

- Route chỉ đọc param và render component gốc.
- Component/hook sở hữu trạng thái tải, polling, retry và hủy polling khi unmount.
- Repository/lib sở hữu HTTP, parse/validate DTO và ánh xạ lỗi theo pattern hiện có.
- Domain giữ model submission không phụ thuộc React Native.

## Rủi ro / điều kiện trước khi code

- Highlighter và peer `react-syntax-highlighter` đã cài, typecheck/lint đạt; chưa đo hiệu năng thực tế với source 100.000 ký tự hoặc xem UI trên thiết bị.
- Hiện chưa có mobile flow tạo bản ghi. Problem detail có thể xem các lượt Submit được tạo từ flow khác qua status API.
- Backend trả `problemTitle: null` và không cung cấp per-test details. Không dựng các hàng test case cũ từ mock.
- Submission detail không trả `awarded_xp`; UI tính XP theo difficulty Problem thật và cùng mapping award hiện hành của Learning. Nếu backend thay đổi rule award, mobile mapping cần đổi theo.
