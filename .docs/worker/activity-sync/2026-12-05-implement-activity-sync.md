# Đồng bộ activity Home

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `.docs/pm/specs/learning/activity-sync/{spec,plan,tasks}.md`: ghi nhận người dùng duyệt và thay đề xuất cũ bằng hợp đồng mới.
- `src/domain/home/activity.ts`, `src/domain/home/index.ts`: model và interface repository activity.
- `src/lib/home/activity-repository.ts`, `src/lib/home/index.ts`: gọi API qua Learning client và xác thực response.
- `src/hooks/home/use-home-activity.ts`, `src/hooks/home/index.ts`: tải theo phiên, làm mới khi focus, ứng dụng trở lại và qua nửa đêm Việt Nam.
- `src/components/home/home-view.tsx`: hiển thị streak server, 30 ô activity accessible và trạng thái request.
- `src/domain/home/home-data.ts`, `src/lib/home/demo-home.ts`: bỏ dữ liệu streak demo không còn dùng.

## Functions

### `readDate` - `src/lib/home/activity-repository.ts`
- What it does: kiểm tra ngày lịch hợp lệ.
- Input: giá trị response chưa xác thực.
- Output: ngày ISO hoặc lỗi.
- Why it is written this way: giữ nguyên ngày của server, không chuyển timezone thiết bị.

### `readHomeActivity` - `src/lib/home/activity-repository.ts`
- What it does: xác thực count, timezone và 365 ngày liên tiếp.
- Input: response chưa xác thực.
- Output: HomeActivity hoặc lỗi.
- Why it is written this way: không hiển thị dữ liệu sai hoặc lỗi thành số 0.

### `homeActivityRepository.get` - `src/lib/home/activity-repository.ts`
- What it does: tải activity của phiên qua Learning client.
- Input: access token.
- Output: Promise<HomeActivity>.
- Why it is written this way: tái sử dụng ranh giới HTTP và xử lý lỗi hiện có.

### `useHomeActivity` - `src/hooks/home/use-home-activity.ts`
- What it does: quản lý request và thời điểm làm mới.
- Input: phiên và focus hiện tại.
- Output: trạng thái request và retry.
- Why it is written this way: cách ly theo phiên, tải lại khi quay về Home hoặc sang ngày Việt Nam.

### `HomeView` - `src/components/home/home-view.tsx`
- What it does: hiển thị streak và activity cùng các phần Home hiện có.
- Input: không có props; dùng hooks Home.
- Output: giao diện Home.
- Why it is written this way: thay dữ liệu demo bằng dữ liệu server, cung cấp nhãn trợ năng và lỗi/retry.

### `createDemoHomeData` - `src/lib/home/demo-home.ts`
- What it does: tạo dữ liệu demo cho các phần Home còn lại.
- Input: không có.
- Output: HomeData.
- Why it is written this way: bỏ dữ liệu activity demo đã thay bằng API.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript | domain, adapter, hook | Model và xác thực dữ liệu API. |
| Expo Router, React Native | hook, Home | Focus, vòng đời ứng dụng và giao diện native. |
| Learning client | adapter | Tái sử dụng phiên và xử lý lỗi HTTP. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.
- Kiểm tra parser bằng Node assert: 365 ngày, 30 ngày cuối, ngày thiếu, timezone sai và count âm: pass.

## Left undone

- Chưa kiểm tra API thực tế, event xử lý trễ và giao diện trên thiết bị iOS/Android; phụ thuộc backend và môi trường thiết bị.
