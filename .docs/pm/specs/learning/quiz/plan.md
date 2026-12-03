# Kế hoạch — Quiz

Trạng thái: Approved
Ngày: 2026-12-01
Spec: [spec.md](./spec.md) — Approved. Phạm vi và các điều kiện triển khai còn mở được ghi trong spec.

## Triển khai dự kiến

1. Giữ nguyên màn Quiz tổng quát cùng `DEMO_QUIZ_DATA` theo yêu cầu không chạm mock data; không dùng lịch sử attempt làm nguồn thay thế cho danh sách Quiz. Đối chiếu hợp đồng LRN-009 backend 1.7 cho luồng chapter và XP: `finish` trả summary có `xpAwarded`, còn `result` trả attempt có `summary.xpAwarded`.
2. Cập nhật domain quiz, repository, hook, list/question/result và routes cho luồng chapter. Truyền quiz ID, attempt ID, question ID; gửi `selectedOptionId` theo DTO, dùng kết quả server và chặn thao tác trùng đang gửi. Màn kết quả hiển thị `summary.xpAwarded` từ server; không tự tính số XP. Ẩn badge tổng XP demo trong Quiz list vì contract Quiz không trả tổng XP tích lũy. Danh sách quiz trong chapter đọc độ khó từ `GET /api/quizzes/:id` theo ID thật; lỗi tải độ khó không chặn tiến độ và không dùng nhãn tự đoán. Trên card, độ khó in đậm và đứng trước trạng thái; quiz chưa làm không cần nhãn trạng thái và dùng icon “=”, trong lúc làm giữ play, hoàn thành dùng check.
3. Theo kiến trúc, đặt model/interface và use case nghiệp vụ trong domain, HTTP/response mapping trong lib, trạng thái tải/lỗi trong hook, UI trong components và route mỏng trong app. Tái dùng HTTP client, session và config; không thêm dependency chưa cần.
4. Kiểm tra response tại ranh giới mạng, bao gồm `xpAwarded` là số nguyên thuộc `{0,10,20,30}`; xử lý lỗi và thay đổi phiên; loại bỏ demo khỏi luồng chapter đã nối nhưng giữ nguyên demo trên màn Quiz tổng quát. Mobile không cấp lại XP hoặc suy luận award từ lịch sử cục bộ.
5. Kiểm tra điều hướng, trạng thái, quyền và các trường hợp biên trên iOS/Android. Riêng XP: pass đầu theo từng độ khó, fail, pass lại, retry cùng attempt và đọc lại kết quả. Chạy `npx tsc --noEmit`, `npm run lint`, kiểm thử logic đáng kể và ghi work note theo quy trình. Kiểm thử ghi attempt/answer/finish phải dùng tài khoản QA hoặc fixture dùng một lần, không dùng dữ liệu học tập đang hoạt động của người dùng.

## Phụ thuộc và rủi ro

Nguồn danh sách Assigned/Practice được để ngoài phạm vi theo yêu cầu giữ nguyên dữ liệu demo; lịch sử attempt không phải danh sách Quiz. XP đã theo backend LRN-009 1.7; timer không được backend hỗ trợ và nằm ngoài phạm vi. [Checklist backend](../../../../../../BKPractice-backend/.docs/specs/02-learning/quizzes/tasks.md) vẫn để T070–T073 và T074 ở trạng thái chờ kiểm chứng acceptance/migration PostgreSQL; cần kiểm tra response trên môi trường backend mới khi tích hợp. Kiểm thử end-to-end có ghi dữ liệu cần tài khoản QA hoặc fixture.
