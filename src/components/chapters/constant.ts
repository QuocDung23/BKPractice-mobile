import type { ProblemFilter } from "@/domain/problems";

import type { ChapterActivityTab } from "./chapter-detail-header";
import { FadeInLeft, FadeInRight, FadeOutLeft, FadeOutRight } from "react-native-reanimated";

export const DIFFICULTY_FILTERS: readonly ProblemFilter[] = [
  "All",
  "Easy",
  "Medium",
  "Hard",
];

export type ChapterActivityFilter = ProblemFilter | "Done";

export const ACTIVITY_FILTERS: readonly ChapterActivityFilter[] = [
  ...DIFFICULTY_FILTERS,
  "Done",
];

export const ACTIVITY_TABS: readonly {
  id: ChapterActivityTab;
  label: string;
}[] = [
  { id: "problems", label: "Problems" },
  { id: "quizzes", label: "Quizzes" },
];

export const FILTERS_ENTERING = FadeInRight.duration(180);
export const FILTERS_EXITING = FadeOutLeft.duration(160);
export const ACTIVITY_TABS_ENTERING = FadeInLeft.duration(180);
export const ACTIVITY_TABS_EXITING = FadeOutRight.duration(160);
