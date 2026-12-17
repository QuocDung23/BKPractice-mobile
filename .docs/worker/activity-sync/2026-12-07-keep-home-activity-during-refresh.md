# Giữ streak và heatmap khi Home làm mới

Date: 2026-12-07  
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)  
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/hooks/learning/index.ts` cho phép giữ kết quả thành công cùng khóa và tài khoản trong lúc làm mới.
- `src/hooks/home/use-home-activity.ts` bật tùy chọn cho streak và heatmap. Lịch gọi API hiện có tiếp tục áp dụng.

## Functions

### `useLearningRequest` — `src/hooks/learning/index.ts`

- Input gồm khóa request, hàm tải dữ liệu và tùy chọn `keepDataOnRefresh`.
- Output gồm trạng thái request và hàm retry.
- Tùy chọn giữ kết quả thành công trong lúc refresh ở cùng khóa và tài khoản. Request mới vẫn có thể trả lỗi và hiện nút thử lại. Mặc định giữ hành vi hiện có cho các caller khác.

### `useHomeActivity` — `src/hooks/home/use-home-activity.ts`

- Hook đọc phiên hiện tại, gọi repository activity và trả về trạng thái streak, heatmap cùng hàm retry.
- Bật giữ dữ liệu để tránh đổi sang loading khi Home focus lại và dữ liệu hợp lệ đã có.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React và TypeScript | Hooks hiện có | Tái sử dụng kết quả đã có trong state của màn hình với kiểu trả về hiện hành. |

## Checks

- `npx tsc --noEmit` và `npm run lint` đều pass.
- Kiểm tra bằng assertion trên hook với trạng thái giả lập cho lần tải đầu, refresh, đổi khóa, đổi tài khoản, đăng xuất, lỗi và hành vi mặc định.

## Left undone

- Cần đo độ mượt trên iOS và Android để đánh giá animation và chi phí mount màn hình.
