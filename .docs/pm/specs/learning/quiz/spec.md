# Learning — Quiz

Trạng thái: Approved
Ngày: 2026-12-01

## Mục tiêu và phạm vi

Mở quiz được phép theo ID, bắt đầu lượt làm, tải lại lượt, lưu lựa chọn, hoàn tất và xem kết quả/lịch sử của bản thân. Đối tượng là sinh viên đã đăng nhập; không bao gồm chức năng quản trị hay thay đổi backend.

Màn Quiz tổng quát (`Assigned`, `Practice`, `Completed`) tiếp tục dùng dữ liệu demo hiện có và nằm ngoài phạm vi triển khai này theo yêu cầu giữ nguyên mock data. Nguồn danh sách thật cho màn đó sẽ được chốt trong một công việc riêng. Phạm vi hiện tại là luồng Courses → Chapter → Quiz cùng attempt, kết quả và tiến độ.

## Yêu cầu

- Dùng dữ liệu thật theo hợp đồng được xác nhận; không trình bày dữ liệu mẫu hoặc giá trị tự suy đoán như dữ liệu server.
- Chỉ tải dữ liệu khi phiên hợp lệ, sử dụng cơ chế access token và refresh hiện có. Tôn trọng quyền do server thực thi.
- Phân biệt đang tải, rỗng, lỗi có thể thử lại, không có quyền/không tìm thấy và phiên hết hạn. Không chuyển lỗi thành thành công rỗng; không chuyển trạng thái đang tải thành đăng xuất.
- Truyền định danh thực giữa danh sách, chi tiết và hành động; không giữ một đối tượng mẫu cố định cho mọi lựa chọn.
- Dữ liệu server thiếu trường UI: chỉ trình bày giá trị có nguồn hoặc hành vi đã được phê duyệt. Không lộ token, dữ liệu riêng hay chi tiết lỗi nội bộ.
- Trong danh sách quiz của chapter, hiển thị độ khó lấy từ `GET /api/quizzes/:id` (`EASY`, `MEDIUM`, `HARD`) dưới dạng nhãn tiếng Việt, in đậm và đứng trước trạng thái attempt. Nếu trường không có hoặc endpoint không tải được, không tự suy diễn độ khó và không làm hỏng trạng thái tiến độ quiz. Ẩn trạng thái “Chưa làm” khi chưa có attempt.
- Dùng icon “=” cho quiz chưa có attempt, nút play cho quiz đang làm và dấu check cho quiz hoàn thành; trạng thái chưa làm vẫn có trong accessibility label.
- Hiển thị XP được cấp cho attempt trên kết quả Quiz từ `summary.xpAwarded`; giá trị `0` nghĩa là lượt này không có XP mới. Không tự suy diễn lý do khi backend chỉ trả `0`.

## API và hợp đồng

Các endpoint learner đã xác nhận ở backend gồm `GET /api/quizzes/:id`, `GET /api/quizzes/:id/completion/me`, `POST /api/quizzes/:id/attempts`, `GET /api/quiz-attempts/me`, `GET /api/quiz-attempts/:id`, `PUT /api/quiz-attempts/:id/answers/:questionId`, `POST /api/quiz-attempts/:id/finish` và `GET /api/quiz-attempts/:id/result`. Hợp đồng tổng thể được định nghĩa trong [LRN-009 Quiz backend 1.7](../../../../../../BKPractice-backend/.docs/specs/02-learning/quizzes/spec.md); các trường XP liên quan được chốt dưới đây.

### Hợp đồng XP đã đối chiếu với backend

Nguồn: [LRN-009 FR-027/028](../../../../../../BKPractice-backend/.docs/specs/02-learning/quizzes/spec.md), [DTO response](../../../../../../BKPractice-backend/apps/learning-service/src/modules/quizzes/presentation/http/dto/quiz.response.dto.ts) và [logic finish](../../../../../../BKPractice-backend/apps/learning-service/src/modules/quizzes/application/use-cases/finish-quiz-attempt.use-case.ts).

- `POST /api/quiz-attempts/:attemptId/finish` trả `200` với summary gồm `correctCount`, `wrongCount`, `totalQuestions`, `percentage`, `thresholdPercentage`, `passed`, `xpAwarded`, `startedAt`, `finishedAt`.
- `GET /api/quiz-attempts/:attemptId/result` trả attempt đã hoàn tất; `summary` chứa cùng trường `xpAwarded`. Mobile dùng response này để khôi phục kết quả sau khi rời màn hình hoặc tải lại app.
- `xpAwarded` là số nguyên `0`, `10`, `20` hoặc `30`. Backend cấp XP cho lần pass đầu tiên đạt ngưỡng 90% của cặp sinh viên + Quiz, theo độ khó của Quiz revision đã làm: `EASY` = 10, `MEDIUM` = 20, `HARD` = 30. Cùng một Quiz xuất hiện ở revision, Chapter hoặc Course khác vẫn chỉ thưởng một lần cho sinh viên đó.
- Lượt chưa đạt, lần pass sau lần đầu và retry kết thúc attempt không tạo XP mới. Retry cùng attempt trả lại kết quả và `xpAwarded` đã lưu. Nếu sinh viên đã pass Quiz trước rollout XP thì lượt làm lại sau rollout cũng không được thưởng; không backfill XP. Attempt còn đang làm lúc rollout được xét khi finish.
- Mobile MUST coi `xpAwarded` trong response là nguồn sự thật; MUST NOT tự tính award từ tỷ lệ, độ khó, lịch sử cục bộ hoặc gửi XP/độ khó có thẩm quyền lên backend. Giá trị thiếu, sai kiểu hoặc ngoài tập hợp hợp lệ là response không hợp lệ, không được tự đổi thành `0`.
- XP của một attempt không phải tổng XP tích lũy. Không dùng `xpAwarded` để điền tổng XP trong Quiz list; badge tổng XP demo hiện có phải được ẩn khi thay dữ liệu mẫu. XP theo tuần/tháng trên Ranking thuộc hợp đồng riêng.

## Tiêu chí nghiệm thu

- Bắt đầu đúng quiz, lưu lựa chọn đúng câu, khôi phục lượt đang làm, hoàn tất và hiển thị kết quả server; xử lý lỗi và trạng thái hết hạn/xung đột theo hợp đồng.
- Lần pass đầu tiên hiển thị chính xác `xpAwarded` backend trả về theo độ khó revision; lượt fail, pass lại, retry cùng attempt và Quiz đã pass trước rollout không hiển thị award mới.
- Kết quả được mở lại từ API giữ nguyên `xpAwarded` đã lưu; mobile không cộng award trùng khi request finish được gửi lại.
- Với mạng lỗi, `403`, `404` và phiên hết hạn, trạng thái tương ứng được xử lý rõ ràng, không hiển thị thành công giả; có thể thử lại khi phù hợp.
- Màn hình hoạt động với dữ liệu rỗng và nội dung dài trên iOS/Android; không dùng dữ liệu demo như dữ liệu API.

## Câu hỏi mở / rủi ro triển khai

XP đã được đối chiếu theo LRN-009 1.7. Backend không cung cấp thời gian làm bài/timer nên timer nằm ngoài phạm vi. Nguồn dữ liệu thật cho màn Quiz tổng quát được để lại cho công việc sau; không dùng lịch sử attempt làm danh sách Quiz và không thay dữ liệu demo trong phạm vi hiện tại. Badge tổng XP trong Quiz list cũng nằm ngoài phạm vi vì API Quiz không trả tổng XP tích lũy; spec Ranking hiện chỉ có XP theo tuần/tháng.

## Phụ thuộc

[Kiến trúc](../../../architecture/README.md), [quy trình](../../../../agent/working-agreement.md), phiên đăng nhập hiện có và hợp đồng backend LRN-009 1.7. Phạm vi chapter, attempt, kết quả và XP đã được duyệt; nguồn danh sách cho màn Quiz tổng quát là phần việc tương lai, không chặn phạm vi hiện tại.
