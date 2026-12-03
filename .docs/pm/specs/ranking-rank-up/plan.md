# Kế hoạch — Hiệu ứng thăng hạng sau Quiz

Trạng thái: Approved  
Ngày: 2026-12-01
Spec: [spec.md](./spec.md) — Approved ngày 2026-12-01; plan đã được duyệt cùng ngày. Cổng sửa `src/` đã mở theo working agreement.

## Triển khai dự kiến

1. Dùng `useLeaderboard("week", 1)` trong `QuizQuestionView` để đọc `me.rank` khi flow bắt đầu.
   Nếu request đang tải hoặc lỗi, vẫn giữ Quiz hoạt động bình thường.
2. Khi Quiz kết thúc, truyền snapshot rank cùng `attemptId` tới route `/quiz-result`. Không lưu snapshot
   vào bộ nhớ bền vững; route mở trực tiếp hoặc attempt đã hoàn tất trước đó sẽ không có snapshot.
3. Sau khi `QuizResultView` tải kết quả, chỉ khi `summary.xpAwarded > 0` và có snapshot hợp lệ thì tải
   lại leaderboard tuần. So sánh rank mới/cũ bằng quy tắc trong spec; lỗi ranking chỉ bỏ qua effect.
4. Tạo một component `RankUpCelebration` trong `src/components/quiz/`. Dùng hai ảnh mascot được nhúng
   trong HTML tham chiếu, nền mint của brand, vòng vàng, chip XP, rank mới, pháo sáng hai bên và nút
   Continue ghim ở đáy safe area.
5. Dùng React Native `Animated` hiện có, `useReducedMotion` hiện có và native driver cho opacity/
   transform. Cleanup animation khi overlay unmount; reduced motion hiển thị trạng thái tĩnh.
6. Không thêm dependency. Không sửa backend, giao diện Ranking, XP calculation hoặc dữ liệu demo Quiz.
7. Chạy `npx tsc --noEmit`, `npm run lint`; xem trên iOS/Android nếu simulator khả dụng và ghi work
   note theo quy trình.

## Tệp dự kiến

| Vị trí | Trách nhiệm |
| --- | --- |
| `src/components/quiz/quiz-question-view.tsx` | Ghi nhận snapshot tuần và chuyển qua route kết quả sau khi finish. |
| `src/components/quiz/quiz-result-view.tsx` | Điều kiện tải rank sau, so hạng và quản lý vòng đời overlay. |
| `src/components/quiz/rank-up-celebration.tsx` | Overlay, mascot, animation, confetti, Continue và reduced-motion fallback. |
| `src/assets/images/ranking-rank-up-*.jpg` | Hai pose mascot lấy từ prototype HTML người dùng cung cấp. |
| `src/hooks/ranking/use-leaderboard.ts` | Cho phép tắt request khi flow kết quả không đủ điều kiện kiểm tra thăng hạng. |

## Rủi ro và quyết định

- Không có rank snapshot hoặc API ranking lỗi thì effect không chạy; không ảnh hưởng kết quả Quiz.
- Snapshot đầu flow có thể cũ khi Quiz kéo dài, nhưng đây là thứ hạng thật trước hoạt động Quiz. Backend
  không cung cấp rank trước/sau trong response finish nên mobile so bằng hai lần đọc leaderboard.
- Màn Quiz Result hiện có XP award thật. Hiệu ứng dùng award đó, không cộng XP ở mobile.
