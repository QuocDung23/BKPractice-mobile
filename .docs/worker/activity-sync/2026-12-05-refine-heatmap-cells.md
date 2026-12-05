# Refine heatmap cells

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-activity-heatmap.tsx`: use centered square cells instead of stretched bars, preserving seven weekday rows and the existing activity data.

## Functions

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: displays the existing activity heatmap with compact square cells.
- Input: activity request state and retry action.
- Output: activity card.
- Why it is written this way: keeps the calendar layout legible without stretching days across the card.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native | Heatmap | Adjust native layout and cell sizes. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- Device visual verification was not run.
