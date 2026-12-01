# Checklist — Quiz

Trạng thái: Approved — đã được duyệt để triển khai.
Ngày: 2026-12-01

- [x] Chốt phạm vi: luồng Courses → Chapter → Quiz dùng API; màn Quiz tổng quát giữ nguyên dữ liệu demo theo yêu cầu. XP đã được đối chiếu với backend LRN-009 1.7.
- [x] Hoàn thiện và duyệt [spec](./spec.md); cập nhật [plan](./plan.md) theo quyết định.
- [x] Đối chiếu các nơi gọi, route, model, nguồn demo và phần ảnh hưởng; không sửa mock data.
- [x] Thực hiện domain/repository/hook/UI và truyền ID thực cho luồng chapter, attempt, answer và result theo plan đã duyệt.
- [x] Rà soát trạng thái rỗng, tải, lỗi mạng, quyền, phiên hết hạn và điều hướng trong code; luồng chapter/progress đã được kiểm tra trên simulator.
- [ ] Kiểm thử end-to-end bằng tài khoản QA/fixture: bắt đầu, lưu câu trả lời, tiếp tục attempt, hoàn tất và hiển thị result; không ghi vào tiến độ tài khoản học tập đang hoạt động.
- [ ] Kiểm thử XP với backend/fixture: pass đầu ở từng độ khó, fail, pass lại, retry cùng attempt và đọc lại result; xác nhận chỉ dùng `xpAwarded` server trả về.
- [x] Hiển thị độ khó server trả về trên thẻ quiz trong chapter; giữ nhãn vắng mặt khi API không cung cấp dữ liệu.
- [x] Chạy typecheck, lint và ghi work note. Repo hiện không khai báo script/test runner cho Quiz; kiểm thử end-to-end ở các mục trên còn chờ môi trường QA.
