# Refine Quiz rank-up celebration

Date: 2026-12-01
Spec: .docs/pm/specs/ranking-rank-up/spec.md (Approved)
Plan: .docs/pm/specs/ranking-rank-up/plan.md (Approved, refined per user direction)

## What was done

- `src/components/quiz/rank-up-celebration.tsx` - changed the full-screen canvas from dark green to the app's mint `learn` token, switched text and status-bar treatment for the light surface, and anchored the Continue button to the bottom safe area.
- `src/components/quiz/rank-up-celebration.tsx` - added two coordinated firework bursts from the left and right edges using the existing animation progress; the existing central confetti burst remains.
- `.docs/pm/specs/ranking-rank-up/plan.md` - updated the visual implementation detail to match the requested mint background, bottom CTA, and side fireworks.
- `.docs/pm/specs/ranking-rank-up/tasks.md` - recorded the visual refinement.

## Functions

### `RankUpCelebration` - `src/components/quiz/rank-up-celebration.tsx`

- What it does: Renders the rank-up modal on the mint background, keeps the reward content centered, pins Continue to the safe-area bottom, and plays the existing mascot/rank/confetti sequence with new side fireworks.
- Input: New rank, server-awarded XP, and close callback.
- Output: Accessible full-screen reward overlay.
- Why it is written this way: Reuses the current single native-driven timeline and design tokens; the new fireworks are decorative interpolations and add no dependency or repeating animation.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Existing NativeWind brand tokens | Rank-up modal | Applies the app's mint canvas, green text, and primary CTA consistently. |
| React Native `Animated` interpolation | Side firework sparks | Reuses the shared progress value for two brief bursts with native-driven transforms and opacity. |
| `SafeAreaView` | Rank-up modal layout | Keeps the bottom CTA above the device home indicator. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Simulator visual check: not run; CoreSimulatorService was unavailable in the prior simulator check.

## Left undone

- Verify the mint layout and bilateral firework timing on an iOS and Android simulator when simulator services are available.
