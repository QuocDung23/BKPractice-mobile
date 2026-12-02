# Checklist — Submission Result View

Trạng thái: Approved — đã được duyệt để triển khai.  
Ngày: 2026-12-02

- [x] Nhận `submissionId` UUID v4 qua route; Problem detail truyền ID của Submit gần nhất từ status API.
- [x] Cài highlighter cho React Native, Expo Clipboard và type definitions; xác nhận peer/API tương thích với Expo SDK 58, React Native 0.88 và Expo Web. Chưa kiểm tra hiệu năng thực tế với source tối đa 100.000 ký tự.
- [x] Thêm model, repository và validate response theo `GET /api/submissions/:publicId`.
- [x] Thêm hook tải detail, retry và polling 5 giây; dừng polling khi terminal hoặc rời màn hình.
- [x] Đổi result screen từ demo sang dữ liệu thật; hiển thị đúng RUN/SUBMIT, status và trường nullable; bỏ score/số test đạt, thay bằng XP theo backend award rule.
- [x] Render source code đầy đủ, syntax highlight/copy, fallback monospace và cuộn ngang/dọc.
- [x] Loại test case giả; chỉ hiển thị stdout/stderr cho RUN; không hiển thị output Submit.
- [x] Thể hiện loading, pending, terminal, not-found/forbidden, session expiry và lỗi có thể retry.
- [x] Giữ nút `View result` luôn hiện; nút trắng khi chưa có ID và chưa solved, xanh khi đã có submission/đã solved; chỉ mở route khi có ID.
- [x] Hiển thị nhãn `Solved`/`Not solved` rõ trong Problem list bằng `problem.solved` từ Progress API.
- [x] Chạy typecheck/lint và ghi work note.
- [ ] Kiểm tra giao diện thực tế trên iOS, Android và Expo Web; kiểm tra hiệu năng với source tối đa 100.000 ký tự.
