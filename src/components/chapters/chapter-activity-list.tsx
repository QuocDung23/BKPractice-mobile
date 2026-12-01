import type { ReactElement } from "react";
import { View } from "react-native";

import { ProblemList } from "@/components/problems";
import { QuizList } from "@/components/quiz";
import type { CourseChapter } from "@/domain/courses";
import type { LearningRequestResult } from "@/domain/learning";
import type { ProblemFilter } from "@/domain/problems";
import type { QuizProgressCollection } from "@/domain/quiz";

import type { ChapterActivityTab } from "./chapter-detail-header";

type ChapterActivityListProps = {
  chapter: CourseChapter;
  activeTab: ChapterActivityTab;
  difficultyFilter: ProblemFilter;
  quizProgress: LearningRequestResult<QuizProgressCollection>;
};

export function ChapterActivityList({
  chapter,
  activeTab,
  difficultyFilter,
  quizProgress,
}: ChapterActivityListProps): ReactElement {
  return (
    <View className="gap-3">
      {activeTab === "problems" ? (
        <ProblemList
          problems={chapter.problems}
          difficultyFilter={difficultyFilter}
        />
      ) : (
        <QuizList
          quizzes={chapter.quizzes}
          difficultyFilter={difficultyFilter}
          progress={quizProgress.state}
          retryProgress={quizProgress.retry}
        />
      )}
    </View>
  );
}
