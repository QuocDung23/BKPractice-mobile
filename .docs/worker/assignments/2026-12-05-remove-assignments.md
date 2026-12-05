# Remove assignments

Date: 2026-12-05
Spec: .docs/pm/specs/learning/assignments/spec.md (Approved; superseded for this removal by the user's current direction)
Plan: .docs/pm/specs/learning/assignments/plan.md

## What was done

- Removed assignment routes from `src/app` and their registration in `src/components/navigation/root-navigation.tsx`.
- Removed assignment screens, unused cards, domain types and the Home assignment placeholder.
- `src/components/home/home-view.tsx` — no longer renders the assignment placeholder.

## Functions

### `HomeView` — `src/components/home/home-view.tsx`

- What it does: Composes the Home screen without the assignment placeholder.
- Input: None.
- Output: The Home screen.
- Why it is written this way: Assignments are no longer part of the application.

Removed assignment route components, screens and card components, together with their unused domain types.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Expo Router and React Native | Navigation and Home | Remove unused screens and their navigation entries. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Search for assignment references in `src`: no matches.
- Device UI: not checked.

## Left undone

- The previously approved assignment documentation still describes the former planned feature.
