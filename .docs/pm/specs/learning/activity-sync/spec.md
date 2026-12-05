# Mobile — Đồng bộ streak và heatmap Home

Status: Approved.  
Ngày: 2026-12-05  
Nguồn: Backend LRN-011 spec 1.0; `.docs/pm/specs/learning/activity-api-handoff.md`.

## Mục tiêu và phạm vi

Người học đã đăng nhập xem streak và heatmap trên Home cùng dữ liệu với web. Thay streak demo và dải chip ngày hiện tại bằng streak và 30 ngày cuối của response; các thẻ Home khác giữ phạm vi hiện tại. Hợp đồng này thay thế đề xuất Home streak cũ dùng hai endpoint, timezone thiết bị và breakdown theo loại.

## Hợp đồng API

`GET /api/progress/me/activity` qua Gateway bằng phiên hiện tại; không có query, body hoặc userId. Response `{ from, to, timeZone, currentStreakDays, days: [{ date, activityCount }] }`. Có đúng 365 ngày liên tiếp tăng dần từ `from` tới `to`, gồm count 0; timezone là `Asia/Ho_Chi_Minh`. `date` là ngày lịch `YYYY-MM-DD`; không chuyển qua timezone thiết bị. API không cung cấp breakdown Problem/Quiz. Query lạ trả 400, thiếu/sai xác thực trả 401; dùng xử lý lỗi và phiên hiện có.

## Quy tắc hiển thị

- Dùng `currentStreakDays` của server và 30 phần tử cuối của `days`. Không tính lại streak/heatmap từ danh sách Problem và Quiz.
- Streak xét lần ACCEPTED đầu tiên mỗi Problem và lần pass đầu tiên mỗi Quiz; nếu hôm nay chưa có lần đầu thì vẫn tính từ hôm qua, còn nếu cả hai ngày không có thì bằng 0. Heatmap tính mỗi submission ACCEPTED và mỗi Quiz attempt FINISHED/pass, kể cả lặp; delivery trùng không cộng thêm.
- Ngày tính theo giờ Việt Nam, 00:00 thuộc ngày mới; streak dùng toàn bộ lịch sử có sẵn. Ô hiển thị tổng activity và nhãn trợ năng gồm ngày/count; không hiển thị breakdown không có trong API.
- Loading không dùng số mẫu; thành công rỗng hiện streak 0 và 30 ô 0; lỗi hiện lỗi/retry, không giả thành 0. Làm mới khi Home được mở/focus trở lại và qua nửa đêm Việt Nam khi màn hình mở. Sau Quiz/Problem thành công, refetch theo luồng hiện có; không tự cộng trước khi event được xử lý.
- Dữ liệu phải gắn với phiên hiện tại, không lộ cache tài khoản cũ sau logout hoặc chuyển tài khoản.

## Nghiệm thu

1. Mobile và web cùng tài khoản hiển thị cùng streak và count cho các ngày trùng nhau, bất kể timezone thiết bị.
2. Home hiển thị 30 ngày cuối; ngày trống, hôm qua có streak, lần lặp và 23:59/00:00 đúng dữ liệu server.
3. Kiểm loading, lỗi/retry, 401, đổi tài khoản, focus và qua nửa đêm trên iOS/Android.
4. Sau hoàn thành và refetch, UI phản ánh backend; trường hợp event đến trễ không hiện số được client tự cộng.

## Ngoài phạm vi và phụ thuộc

Không sửa backend, thêm API ghi, breakdown từng loại, longest streak hoặc đổi các thẻ Home khác. Backend/Gateway phải triển khai và migration chạy trước; lịch sử Problem cũ có thể thiếu hoặc gần đúng. PostgreSQL/RabbitMQ integration của backend còn cần xác minh.
