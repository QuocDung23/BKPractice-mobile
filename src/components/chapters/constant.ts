import type { ProblemFilter } from "@/domain/problems";

import type { ChapterActivityTab } from "./chapter-detail-header";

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
