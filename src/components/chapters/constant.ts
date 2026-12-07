import { FadeInLeft, FadeInRight, FadeOutLeft, FadeOutRight } from "react-native-reanimated";

import type { ProblemFilter } from "@/domain/problems";
import type { ChapterActivityFilter, ChapterActivityTab } from "@/stores/learning-filters";

export const DIFFICULTY_FILTERS: readonly ProblemFilter[] = [
  "All",
  "Easy",
  "Medium",
  "Hard",
];

export const ACTIVITY_FILTERS: readonly ChapterActivityFilter[] = [
  ...DIFFICULTY_FILTERS,
  "Done",
];

export const ACTIVITY_TABS: readonly ChapterActivityTab[] = ["problems", "quizzes"];

export const ACTIVITY_TAB_LABELS: Readonly<Record<ChapterActivityTab, string>> = {
  problems: "Problems",
  quizzes: "Quizzes",
};

export const FILTERS_ENTERING = FadeInRight.duration(180);
export const FILTERS_EXITING = FadeOutLeft.duration(160);
export const ACTIVITY_TABS_ENTERING = FadeInLeft.duration(180);
export const ACTIVITY_TABS_EXITING = FadeOutRight.duration(160);
