# Gom repository về module nghiệp vụ

Date: 2026-12-07

## What was done

- Chuyển repository của auth, courses, home, problems, quiz, ranking và submissions từ `src/lib` tới module tương ứng trong `src/domain`. Cập nhật barrel và import ở các hook.
- Đặt cấu hình xác thực, Microsoft PKCE, session store và cache hồ sơ trong module auth. Giữ tiện ích initials, HTTP client, bộ đọc response, theme và spring dùng chung ở `src/lib`.
- Cho HTTP client và bộ đọc response import định nghĩa lỗi trực tiếp từ `domain/auth/types` để tránh vòng import qua barrel auth.
- Cập nhật sơ đồ kiến trúc và đường dẫn hiện hành trong các kế hoạch liên quan.

## Functions

- Giữ nguyên thân hàm của repository, cache, PKCE và công cụ lưu phiên. Các thay đổi ở import và export giữ nguyên các điểm gọi đang dùng.

## Technologies used

TypeScript dùng alias hiện có và barrel theo module. Axios và các module Expo tiếp tục thực hiện HTTP, PKCE và lưu phiên.

## Checks

- `npx tsc --noEmit`, `npm run lint` và `git diff --check` đều pass.
- Kiểm tra graph của 42 module `domain` và `lib` sau khi loại import chỉ dùng cho type. Không phát hiện vòng import runtime.
- Đối chiếu thân hàm và cấu hình của 14 file chuyển vị trí với phiên bản trước refactor.

## Left undone

- Chưa chạy luồng đăng nhập và tải dữ liệu trên thiết bị.
