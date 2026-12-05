# Home header weekdays

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved); .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md; .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-header.tsx` — added Monday-to-Sunday indicators under the streak, highlighting the current day from the activity response's calendar date.

## Functions

### `HomeHeader` — `src/components/home/home-header.tsx`

- What it does: Renders the greeting, streak and current weekday.
- Input: Activity request state and retry callback.
- Output: The Home header.
- Why it is written this way: Uses the server's date without converting it to the device timezone; shows weekdays only after activity loads successfully.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native and TypeScript | Home header | Render accessible weekday indicators with the existing activity state. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Node assertion for Monday, Saturday and Sunday mapping: passed.
- Device UI: not checked.

## Left undone

- None.
