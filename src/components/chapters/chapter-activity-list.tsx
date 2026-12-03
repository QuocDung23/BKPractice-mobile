import type { ReactElement } from "react";
import { View } from "react-native";

import { ProblemList } from "@/components/problems";
import { QuizList } from "@/components/quiz";
import type { CourseChapter, CourseProgress } from "@/domain/courses";
import type {
  LearningRequest,
  LearningRequestResult,
} from "@/domain/learning";
import type { QuizProgressCollection } from "@/domain/quiz";

import type { ChapterActivityFilter } from "./constant";
import type { ChapterActivityTab } from "./chapter-detail-header";

type ChapterActivityListProps = {
  chapter: CourseChapter;
  activeTab: ChapterActivityTab;
  filter: ChapterActivityFilter;
  activityProgress: LearningRequest<CourseProgress>;
  retryActivityProgress: () => void;
  quizProgress: LearningRequestResult<QuizProgressCollection>;
};

export function ChapterActivityList({
  chapter,
  activeTab,
  filter,
  activityProgress,
  retryActivityProgress,
  quizProgress,
}: ChapterActivityListProps): ReactElement {
  return (
    <View className="gap-3">
      {activeTab === "problems" ? (
        <ProblemList
          problems={chapter.problems}
          filter={filter}
          progress={activityProgress}
          retryProgress={retryActivityProgress}
        />
      ) : (
        <QuizList
          quizzes={chapter.quizzes}
          filter={filter}
          progress={quizProgress.state}
          retryProgress={quizProgress.retry}
        />
      )}
    </View>
  );
}
