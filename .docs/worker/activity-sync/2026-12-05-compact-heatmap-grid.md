# Compact heatmap grid

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-activity-heatmap.tsx`: arrange the 30 activity days in three responsive rows of ten square cells in chronological order.

## Functions

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: renders a compact 30-day activity grid and request states.
- Input: activity request state and retry action.
- Output: Home activity card.
- Why it is written this way: evenly fills the available card width while retaining date and count accessibility labels.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native | Activity card | Responsive layout and accessible daily cells. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- Device visual verification was not run.
