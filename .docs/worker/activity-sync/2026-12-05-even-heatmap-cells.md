# Even heatmap cells

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-activity-heatmap.tsx`: give every cell the same explicit flex basis, grow, shrink, and square aspect ratio to divide each row evenly.

## Functions

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: renders equally sized activity cells in three rows.
- Input: activity request state and retry action.
- Output: activity card.
- Why it is written this way: equal flex bases avoid uneven cell sizing while adapting to available width.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native flexbox | Heatmap | Allocate equal responsive cell widths. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- Visual verification on device was not run.
