# Distribute heatmap columns

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-activity-heatmap.tsx`: distribute the weekly columns evenly across the card while retaining square cells.

## Functions

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: renders the activity heatmap with evenly spaced weekly columns.
- Input: existing activity request state and retry action.
- Output: activity card.
- Why it is written this way: uses the available width without stretching each day into a bar.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native | Heatmap | Distribute columns using flex layout. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- Device visual verification was not run.
