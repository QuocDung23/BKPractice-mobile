import { create } from "zustand";

import type { CourseActivityStatus } from "@/domain/courses";
import type { ProblemFilter } from "@/domain/problems";

export type CourseFilter = "All" | Exclude<CourseActivityStatus, "Not Started">;
export type ChapterActivityFilter = ProblemFilter | "Done";
export type ChapterActivityTab = "problems" | "quizzes";

type LearningFilters = {
  courseFilter: CourseFilter;
  chapterFilters: Partial<Record<string, Partial<Record<ChapterActivityTab, ChapterActivityFilter>>>>;
  setCourseFilter: (filter: CourseFilter) => void;
  setChapterFilter: (chapterId: string, tab: ChapterActivityTab, filter: ChapterActivityFilter) => void;
};

export const useLearningFilters = create<LearningFilters>((set) => ({
  courseFilter: "All",
  chapterFilters: {},
  setCourseFilter: (courseFilter) => set({ courseFilter }),
  setChapterFilter: (chapterId, tab, filter) =>
    set(({ chapterFilters }) => ({
      chapterFilters: {
        ...chapterFilters,
        [chapterId]: { ...chapterFilters[chapterId], [tab]: filter },
      },
    })),
}));
