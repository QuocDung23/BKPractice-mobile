# Restore Home UI without mock data

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md

## What was done

- `src/components/home/home-view.tsx`: restored the notification icon and the recommended quiz, weekly progress, assignment and achievement layouts. Unavailable values are labelled as such, with no fabricated counts or mock navigation. Existing real data remains connected.

## Functions

### `HomeView` - `src/components/home/home-view.tsx`
- What it does: renders the restored Home layouts and existing real data.
- Input: no props; reads existing Home hooks.
- Output: Home screen with unavailable states for sections without confirmed data.
- Why it is written this way: preserves the requested UI without displaying mock values or acting on fictional records.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native and Expo Symbols | Home | Restore the established mobile layout. |
| TypeScript | Home | Check the screen and callers. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.

## Left undone

- API contracts for the restored unavailable sections and device verification remain outstanding.
