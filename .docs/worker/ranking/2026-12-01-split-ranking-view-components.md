# Split Ranking view components

Date: 2026-12-01
Spec: .docs/pm/specs/ranking/spec.md (Approved)
Plan: .docs/pm/specs/ranking/plan.md

## What was done

- `src/components/ranking/ranking-view.tsx` — reduced to screen state, request status, and composition of Ranking components.
- `src/components/ranking/ranking-header.tsx` — moved the title and week/month selector into a focused component.
- `src/components/ranking/ranking-podium.tsx` — moved Top 3 rendering and podium placement into a focused component.
- `src/components/ranking/ranking-viewer-card.tsx` — moved the pinned viewer card into its own component.
- `src/components/ranking/ranking-list.tsx` — moved leaderboard rows and pagination into one component.
- `src/components/ranking/ranking-avatar.tsx` — reused avatar URL and initials rendering across the podium, viewer card, and rows.
- `src/components/ranking/ranking-formatters.ts` — kept XP formatting in one shared module function.

## Functions

### `RankingView` — `src/components/ranking/ranking-view.tsx`

- What it does: Owns period/page state, requests leaderboard data, and composes the screen components.
- Input: No props; uses `useLeaderboard`.
- Output: Ranking screen with request status and the appropriate data components.
- Why it is written this way: Keeps screen state in one place while making each visual section independently maintainable.

### `changePeriod` — `src/components/ranking/ranking-view.tsx`

- What it does: Switches week/month and resets the page to 1.
- Input: Current React state.
- Output: Updated period and page state.
- Why it is written this way: Keeps period behavior owned by the screen, not the presentational header.

### `RankingHeader` — `src/components/ranking/ranking-header.tsx`

- What it does: Renders the Ranking title and current period control.
- Input: `LeaderboardPeriod` and period-change callback.
- Output: Header component.
- Why it is written this way: Separates period presentation from request and pagination state.

### `RankingPodium` — `src/components/ranking/ranking-podium.tsx`

- What it does: Renders the Top 3 in the existing visual podium order.
- Input: Top entries and viewer ID for the local “You” label.
- Output: Podium component or `null` when there are no entries.
- Why it is written this way: Keeps rank-specific layout and styling out of the screen composition.

### `RankingViewerCard` — `src/components/ranking/ranking-viewer-card.tsx`

- What it does: Renders the pinned viewer entry when it is not in the visible podium or page.
- Input: The viewer's leaderboard entry.
- Output: Highlighted viewer card.
- Why it is written this way: Isolates the viewer-specific card from the regular list.

### `RankingList` — `src/components/ranking/ranking-list.tsx`

- What it does: Renders the current page rows and pagination controls.
- Input: Leaderboard page, viewer ID, and page-change callback.
- Output: List and pagination components.
- Why it is written this way: Keeps page-level layout and navigation together.

### `RankingAvatar` — `src/components/ranking/ranking-avatar.tsx`

- What it does: Renders an avatar URL or initials when no URL is available.
- Input: Display name, nullable avatar URL, size, and visual classes.
- Output: Avatar component.
- Why it is written this way: Removes the repeated image/initials branch from each Ranking section.

### `formatXp` — `src/components/ranking/ranking-formatters.ts`

- What it does: Formats an XP number with comma grouping.
- Input: XP integer.
- Output: Display string.
- Why it is written this way: Keeps score formatting consistent across podium, viewer card, and rows.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React component composition | `src/components/ranking/` | Follows the repository's one-component-per-file rule and isolates each UI responsibility. |
| Existing React Native and NativeWind components | Ranking child components | Preserves the current mobile UI and styling without adding dependencies. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- No behavior, API, or visual changes were intended; simulator inspection was not repeated for this refactor.
