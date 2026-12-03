# Submission Result View — Xem chi tiết kết quả

Trạng thái: Approved  
Ngày: 2026-12-02  
Phạm vi: màn hình mobile chỉ đọc chi tiết một lần Run hoặc Submit.

## Mục tiêu

Hiển thị mã nguồn và kết quả đã lưu cho một bản ghi Submission thuộc người dùng đang đăng nhập. Backend Submission là nguồn dữ liệu duy nhất; màn hình không dựng kết quả mẫu hoặc tự suy luận phán quyết.

## Tác nhân

- **Người dùng đã đăng nhập:** mở chi tiết bản ghi của chính mình.
- **API Gateway và Submission Service:** xác thực phiên, kiểm tra quyền sở hữu và trả chi tiết bản ghi.

## Phạm vi

- Nhận public ID của Submission qua route và tải chi tiết từ backend.
- Từ Problem detail, mở bản Submit gần nhất khi backend trả `submissionId`.
- Hiển thị mã nguồn đầy đủ ở chế độ chỉ đọc, cùng trạng thái, thông tin kết quả có dữ liệu và chẩn đoán được backend cho phép.
- Cho thấy rõ Problem đã giải hay chưa bằng nhãn trạng thái ở danh sách Problem.
- Theo dõi trạng thái đang xử lý cho đến khi có kết quả cuối cùng.
- Không bao gồm tạo Run/Submit, danh sách lịch sử, trình soạn thảo, sửa mã, hay dữ liệu từng test case.

## Hợp đồng backend đã đối chiếu

- `GET /api/submissions/:publicId` trả chi tiết của bản ghi thuộc người gọi đã xác thực. `id` trong response là public ID dùng cho route này.
- Response gồm `id`, `kind`, `problemId`, `problemTitle`, `language`, `sourceCodeSize`, `status`, `score`, `passedTests`, `totalTests`, `runtimeMs`, `memoryKb`, `createdAt`, `updatedAt`, `sourceCode`, `compileOutput` và `error`.
- `error` có dạng `{ line?, column?, message }`. Các trường kết quả có thể `null` khi chưa có verdict.
- `kind=RUN` có thêm `stdout` và `stderr`. `kind=SUBMIT` không trả hai trường này; output từ test case ẩn không được hiển thị.
- `problemTitle` hiện được backend trả `null`. Chi tiết backend không có danh sách test case hay kết quả riêng từng test.
- `POST /api/run` và `POST /api/submissions` được nhận bất đồng bộ với `202`; response cung cấp `id`, `kind`, `status`, `language`, `createdAt`. Việc tạo bản ghi nằm ngoài phạm vi spec này; route viewer nhận ID từ caller.
- `GET /api/submissions/problems/:problemId/status` trả `{ state, submissionId }` cho người dùng đang đăng nhập. `state` là `READY`, `JUDGING` hoặc `SOLVED`; `submissionId` có thể trỏ tới Submit gần nhất nếu có, kể cả Submit thất bại trước đó.
- Learning lưu XP đã nhận trong `progress.awarded_xp`, nhưng Submission detail và Progress status API hiện không trả field này. Backend cấp 10/20/30 XP theo difficulty EASY/MEDIUM/HARD cho Submit chính thức được chấp nhận; mobile dùng difficulty thật từ Problem detail và cùng quy tắc để trình bày XP.
- `problem.solved` của danh sách và Problem detail tiếp tục lấy từ Progress API hiện có. Chỉ trạng thái solved mà backend xác nhận mới được gắn nhãn `Solved`.

Nguồn backend: `BKPractice-backend/.docs/specs/03-submission/submission-history/spec.md`, `run-code/spec.md`, `submit-code/spec.md`, `realtime-result/spec.md`; implementation tại `apps/submission-service/src/modules/submissions/presentation/submissions.controller.ts` và `dto/submission-detail.dto.ts`.

## Yêu cầu chức năng

- **SRV-FR-001 — Định danh bản ghi:** Route nhận `submissionId` là UUID v4 public ID. Không tải dữ liệu nếu tham số thiếu hoặc sai định dạng.
- **SRV-FR-002 — Dữ liệu thật:** Màn hình MUST gọi `GET /api/submissions/:publicId` bằng phiên hiện tại và chỉ render dữ liệu response đã kiểm tra. MUST NOT dùng `DEMO_PROBLEM_DATA`, mã preview, trạng thái, điểm, hay thời gian giả.
- **SRV-FR-003 — Mã nguồn đầy đủ:** Màn hình MUST hiển thị toàn bộ `sourceCode`, giữ xuống dòng và thụt lề. Code pane MUST hỗ trợ cuộn và sao chép; hỗ trợ syntax highlighting cho `c`, `cpp`, `java`, `python`. Nếu ngôn ngữ không được highlighter hỗ trợ, hiển thị plain text monospace.
- **SRV-FR-004 — Trạng thái chính xác:** Hiển thị `kind` và `status` từ backend. `RUN` hoàn tất thành `EXECUTED` không được gắn nhãn `ACCEPTED`. `INTERNAL_ERROR` phải được trình bày là lỗi hệ thống, không phải lỗi lời giải.
- **SRV-FR-005 — XP và thông số kết quả:** Không hiển thị score hoặc số test đạt/tổng. Với Submit đã có kết quả cuối, hiển thị XP theo difficulty của Problem: Easy 10, Medium 20, Hard 30 nếu `ACCEPTED`, còn Submit không được chấp nhận nhận 0 XP. Không hiển thị XP cho Run, Submit đang chấm hoặc khi thiếu difficulty context. Runtime và memory chỉ hiện khi backend trả giá trị.
- **SRV-FR-006 — Chẩn đoán:** Hiển thị `error.message`, `line`, `column` và `compileOutput` khi backend trả nội dung. Không tự tạo thông báo lỗi từ status ngoài nhãn trạng thái thân thiện đã định nghĩa.
- **SRV-FR-007 — Output theo loại bản ghi:** Chỉ với `kind=RUN`, hiển thị `stdout` và `stderr` khi có giá trị. Với `kind=SUBMIT`, MUST NOT hiển thị output thô dù response bất thường có chứa trường đó.
- **SRV-FR-008 — Không lộ dữ liệu judge:** Màn hình MUST NOT hiển thị Test Case, expected output, harness, lệnh compile, tham số sandbox, hoặc kết quả riêng từng test. Không giả lập danh sách test case từ số tổng hợp.
- **SRV-FR-009 — Chờ kết quả:** `PENDING`, `QUEUED` và `RUNNING` được xem là chưa có kết quả cuối. Khi màn hình còn mở, đọc lại detail mỗi 5 giây; dừng polling khi nhận trạng thái cuối hoặc khi rời màn hình. Nếu có tín hiệu realtime sẵn có, tín hiệu chỉ kích hoạt lần đọc detail sớm hơn; nó không thay thế dữ liệu detail.
- **SRV-FR-010 — Tải và lỗi:** Có trạng thái đang tải, đang chờ chấm, tải lại được và không tìm thấy/không truy cập được. Mạng lỗi hoặc lỗi server cho phép thử lại; `404` không phân biệt bản ghi không tồn tại với bản ghi thuộc người khác. `401` đi qua xử lý refresh/phiên hiện có.
- **SRV-FR-011 — Ngữ cảnh bài:** Chỉ hiện tiêu đề Problem nếu có từ route context hợp lệ hoặc backend trả tiêu đề khác `null`. Không tự dựng tên từ `problemId`. Thời điểm hiển thị lấy từ `createdAt`; không dựng filename vì backend không có trường đó.
- **SRV-FR-012 — Mở kết quả từ Problem:** Problem detail đọc `GET /api/submissions/problems/:problemId/status`. Nút luôn có nhãn `View result`; nếu có submission ID hoặc Problem đã solved, nút dùng màu xanh hiện tại. Nếu chưa có ID và chưa solved, nút màu trắng và không điều hướng. Khi có `submissionId`, mở result route với đúng ID; lỗi tải status có thể retry khi người dùng nhấn nút.
- **SRV-FR-013 — Phân biệt bài đã giải:** Problem list có nhãn rõ `Solved`/`Not solved` theo `problem.solved` từ Progress API; không suy ra đã giải chỉ từ việc có submission.

## Bảo mật và riêng tư

- Chỉ truy vấn bằng access token hiện có; không gửi owner ID từ client.
- Quyền sở hữu do backend quyết định. Mọi `404` hiển thị cùng một thông báo không tiết lộ bản ghi có tồn tại hay không.
- Không ghi log mã nguồn, stdout/stderr, access token hoặc nội dung chẩn đoán.
- Viewer không lưu bản sao kết quả vào store bền vững.

## Tiêu chí nghiệm thu

- Route với public ID hợp lệ tải đúng bản ghi thật; route thiếu/sai ID không gọi API.
- Nội dung `sourceCode` đầy đủ, giữ format và có thể sao chép; code dài cuộn được, không bị cắt ở preview.
- Các status đang chờ tiếp tục được cập nhật theo chu kỳ 5 giây; polling dừng sau terminal status và khi rời màn hình.
- RUN hiển thị stdout/stderr của chính Run; SUBMIT không hiện stdout/stderr hoặc chi tiết test ẩn.
- Null result fields không hiện thành số 0; không hiển thị các test case riêng lẻ.
- Result view không hiển thị score hoặc số test đạt/tổng; XP chỉ hiển thị cho Submit cuối cùng theo quy tắc award hiện tại của backend.
- Loading, network/server error, retry, session expiry và not-found/forbidden được thể hiện rõ.
- Nút `View result` luôn hiện; nút trắng khi chưa có submission và Problem chưa solved, xanh khi đã có submission hoặc Problem đã solved; không hiện nhãn `No result`.
- Màn hình dùng được trên iOS, Android và Expo Web; highlighter không làm mất khả năng xem/copy code khi không nhận diện được ngôn ngữ.

## Ngoài phạm vi

- Tạo Run hoặc Submit, gọi Judge, nhập/chỉnh sửa code.
- Lịch sử, lọc/phân trang và tìm bản ghi gần nhất.
- Socket.IO client mới; polling detail 5 giây là đường cập nhật bắt buộc.
- Tạo Run/Submit và xem lịch sử đầy đủ. Nút Results chỉ mở Submit gần nhất mà status API trả về.
- Mở editor trên web; backend detail hiện không cấp URL editor.

## Phụ thuộc

- [Submissions tổng thể](../submissions/spec.md) — Approved.
- Backend SUB-003 Submission History — Approved; SUB-001 Run Code, SUB-002 Submit Code và SUB-004 Realtime Result — Approved.
- Phiên đăng nhập và API client hiện có trong mobile.

## Phụ thuộc triển khai

- Problem detail dùng status API hiện có làm caller cho result route; mobile vẫn chưa có flow tạo Run/Submit.
- `react-native-code-highlighter` đã cài và kiểm tra peer/API với React Native 0.88, Expo SDK 58 và Web; hiệu năng với mã nguồn tối đa 100.000 ký tự vẫn cần xác minh trên thiết bị.
