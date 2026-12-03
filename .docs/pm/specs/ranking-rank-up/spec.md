# MOB-RANK-002 — Hiệu ứng thăng hạng sau Quiz

Trạng thái: Approved  
Ngày: 2026-12-01

## Mục tiêu và phạm vi

Khi Quiz vừa hoàn tất, hiển thị một overlay chúc mừng nếu XP thật từ attempt đó làm thứ hạng tuần của
sinh viên tăng lên. Overlay dựa trên animation trong `/Users/keke/Downloads/ranking-rank-up.html` và
dùng màu sắc, mascot cùng animation primitives sẵn có của mobile app.

Feature này tách khỏi bảng Ranking MOB-RANK-001. Không thay đổi cách tính XP, API backend, bảng xếp
hạng hay flow Quiz hiện có.

## Quy tắc kích hoạt

- Chụp `me.rank` của kỳ `week` khi luồng Quiz mở, bằng `GET /api/leaderboard?page=1&limit=10` qua
  repository/hook Ranking hiện có. `me` được trả kể cả khi người đó không ở trang hiện tại.
- Kết quả Quiz phải trả `summary.xpAwarded > 0`.
- Sau khi đọc kết quả, tải lại bảng tuần và chỉ kích hoạt nếu `me.rank` mới tốt hơn hạng cũ:
  `newRank < oldRank`; nếu hạng cũ là `null`, chuyển sang một hạng số cũng là thăng hạng.
- Không hiển thị nếu thiếu snapshot cũ, request ranking lỗi, `newRank` là `null`, XP bằng 0, hoặc
  hạng không tăng. Lỗi ranking không được chặn hoàn tất Quiz hay xem kết quả.
- Chỉ hiển thị khi app đang mở trong flow Quiz kết quả. Không gửi push/local notification, không lưu
  sự kiện để phát lại khi app mở lại, và không phát lại cho kết quả cũ không có snapshot trước Quiz.
- Chỉ so hạng tuần, phù hợp với prototype và mặc định của bảng Ranking. Không thêm lựa chọn kỳ.

## Hiệu ứng

- Hiển thị overlay toàn màn hình trên Quiz Result, có mascot huy hiệu, hai vòng vàng bung nhẹ, chip
  XP thật, hạng mới và nút `Continue`.
- Chuyển động ngắn: mascot bật vào vị trí, nội dung xuất hiện lần lượt, confetti ít hạt bay một lần.
  Không dùng animation lặp liên tục.
- Dùng hai pose mascot trong HTML tham chiếu; không dùng tên, điểm, XP giả hay dữ liệu ranking mẫu.
- Chỉ đóng overlay bằng `Continue` hoặc thao tác back hệ thống. Sau khi đóng, người học ở lại màn kết
  quả Quiz.
- Tôn trọng tùy chọn reduced motion bằng overlay tĩnh, bỏ confetti và hiệu ứng scale.
- Nội dung có thể đọc bằng screen reader; nút đóng overlay có accessibility role/label.

## Tiêu chí nghiệm thu

| Mã | Kịch bản | Kết quả mong đợi |
| --- | --- | --- |
| MOB-RANK-002-AC-001 | Quiz trả XP và hạng tuần tăng | Overlay hiện đúng hạng mới và đúng `xpAwarded`. |
| MOB-RANK-002-AC-002 | Quiz trả XP nhưng hạng không đổi/giảm | Không hiện overlay. |
| MOB-RANK-002-AC-003 | XP bằng 0 hoặc fail | Không tải leaderboard sau kết quả và không hiện overlay. |
| MOB-RANK-002-AC-004 | Trước Quiz chưa xếp hạng, sau Quiz có hạng | Coi là thăng hạng và hiện overlay. |
| MOB-RANK-002-AC-005 | Không lấy được hạng trước/sau | Quiz và trang kết quả vẫn hoạt động; không hiện effect giả. |
| MOB-RANK-002-AC-006 | Mở kết quả cũ không có snapshot trước Quiz | Không hiện lại overlay. |
| MOB-RANK-002-AC-007 | Reduced motion được bật | Thông tin rank/XP và nút Continue vẫn dùng được, không chạy chuyển động/confetti. |
| MOB-RANK-002-AC-008 | Continue hoặc Android back | Overlay đóng, giữ người học ở Quiz Result. |

## Ngoài phạm vi

- Thông báo khi app đóng, push notification, lưu lịch sử thăng hạng hoặc effect khi làm Problem.
- Thay đổi ranking theo tháng, rank backend, API, XP, hoặc giao diện danh sách Ranking.
- Hiện người cụ thể bị vượt qua. Response chỉ đảm bảo `me` và trang hiện tại, không luôn có hàng ngay trên hạng mới.
- Mô phỏng button/reset và các mốc XP giả của HTML prototype.

## Phụ thuộc

[Ranking mobile](../ranking/spec.md), [Quiz mobile](../learning/quiz/spec.md), API leaderboard đã duyệt,
API XP Quiz LRN-009 và [quy trình mobile](../../../agent/working-agreement.md).

## Quyết định đã duyệt

Đã duyệt ngày 2026-12-01 với các điều kiện kích hoạt đã nêu: chỉ so hạng tuần; cần snapshot trước
hợp lệ và `summary.xpAwarded > 0`; thăng hạng khi `newRank < oldRank`, kể cả `oldRank` là `null`.
Thiếu snapshot, ranking lỗi hoặc `newRank` là `null` thì không hiện overlay và không chặn Quiz hay
trang kết quả. Spec, plan và tasks chuyển Approved; chưa sửa `src/`.
