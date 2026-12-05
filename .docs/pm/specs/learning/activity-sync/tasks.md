# Checklist — Mobile activity API

Trạng thái: Approved.

- [x] Duyệt spec và dùng API mới thay đề xuất Home streak cũ.
- [ ] Thêm model/interface và adapter activity dùng authenticated Learning client.
- [ ] Thêm hook với loading/error/retry, cách ly phiên và refetch khi Home focus/quá nửa đêm.
- [ ] Thay streak demo và dải ngày bằng streak/30 ngày cuối, ngày và count accessible.
- [ ] Rà dọn dữ liệu demo activity không còn caller; giữ các thẻ khác.
- [ ] Kiểm cùng web: 0, hôm qua, lặp, timezone, event trễ, logout/đổi tài khoản, iOS/Android.
- [ ] Chạy test phù hợp, `npx tsc --noEmit`, `npm run lint`; ghi work note.
