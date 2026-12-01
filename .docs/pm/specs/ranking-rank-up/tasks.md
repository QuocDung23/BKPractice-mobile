# Công việc — Hiệu ứng thăng hạng sau Quiz

Trạng thái: Approved — đã triển khai source ngày 2026-12-01.
Spec: [spec.md](./spec.md) — Approved ngày 2026-12-01.
Plan: [plan.md](./plan.md) — Approved ngày 2026-12-01.
Spec và plan đã được duyệt; có thể sửa `src/` theo working agreement.

## Chuẩn bị

- [x] **MOB-RANK-002-T001 — Duyệt điều kiện kích hoạt.** Xác nhận chỉ hạng tuần, XP thật lớn hơn 0,
  hạng trước/sau và no-effect khi ranking lỗi.
  **Đã xong 2026-12-01:** người dùng duyệt đúng quy tắc trong spec; spec/plan/tasks chuyển Approved.
- [x] **MOB-RANK-002-T002 — Kiểm tra API/tích hợp hiện có.** Hook `useLeaderboard` đọc `me.rank` từ trang 1;
  route kết quả chỉ nhận snapshot tạm khi đang đi từ Quiz đang làm.

## Triển khai

- [x] **MOB-RANK-002-T003 — Ghi snapshot rank tuần khi mở Quiz.** Không chặn attempt nếu request lỗi.
- [x] **MOB-RANK-002-T004 — So hạng sau kết quả Quiz.** Chỉ đọc lại leaderboard khi `xpAwarded > 0`
  và snapshot trước hợp lệ.
- [x] **MOB-RANK-002-T005 — Thêm overlay rank-up.** Nối mascot, hạng/XP thật, nền mint, nút Continue
  ở đáy safe area, pháo sáng hai bên, animation một lần, reduced-motion và Android back.
- [x] **MOB-RANK-002-T006 — Rà soát các nhánh acceptance.** Overlay chỉ hiện khi rank tuần tăng,
  gồm chuyển từ chưa xếp hạng sang một hạng số. Rank không đổi/giảm/null, XP 0, lỗi API hoặc kết quả
  mở trực tiếp đều không tạo effect. Reduced motion bỏ chuyển động/confetti; Android back đóng overlay.
- [x] **MOB-RANK-002-T007 — Chạy kiểm tra repo và ghi work note.** Typecheck/lint đã chạy và work note
  được ghi. Simulator không khả dụng trong môi trường hiện tại.
