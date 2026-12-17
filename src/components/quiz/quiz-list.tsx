import type { ReactElement } from "react";
import { Text, View } from "react-native";

import type { CourseChapterQuiz } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import type { ProblemFilter } from "@/domain/problems";
import type { QuizProgressCollection } from "@/domain/quiz";

import { ChapterQuizRow } from "./chapter-quiz-row";

type ActivityFilter = ProblemFilter | "Done";

type QuizListProps = {
  quizzes: readonly CourseChapterQuiz[];
  filter: ActivityFilter;
  progress: LearningRequest<QuizProgressCollection>;
};

export function QuizList({
  quizzes,
  filter,
  progress,
}: QuizListProps): ReactElement {
  if (!quizzes.length) {
    return (
      <View className="items-center rounded-[22px] bg-resultRowBackground px-5 py-8">
        <Text className="text-center text-textSecondary font-brand-regular text-[13px]">
          No quizzes in this chapter yet.
        </Text>
      </View>
    );
  }

  const progressData =
    progress.status === "success" ? progress.data : undefined;
  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesDifficulty =
      filter === "All" ||
      filter === "Done" ||
      progress.status !== "success" ||
      progressData?.difficultyByQuizId
        .get(quiz.id)
        ?.toLowerCase() === filter.toLowerCase();
    const matchesDone =
      filter !== "Done" ||
      progressData?.progressByQuizId.get(quiz.id)?.completed === true;
    return matchesDifficulty && matchesDone;
  });
  const emptyMessage = filter !== "Done"
    ? filter === "All"
      ? "No quizzes in this chapter."
      : `No ${filter.toLowerCase()} quizzes in this chapter.`
    : progress.status === "loading"
      ? "Loading completed quizzes…"
      : progress.status !== "success" || progressData?.unavailableQuizIds.size
        ? "Completed quiz status is unavailable."
        : "No completed quizzes in this chapter.";

  return (
    <View className="gap-3">
      {filteredQuizzes.map((quiz) => (
        <ChapterQuizRow key={quiz.id} quiz={quiz} progress={progress} />
      ))}
      {!filteredQuizzes.length ? (
        <View className="items-center rounded-[22px] bg-resultRowBackground px-5 py-8">
          <Text className="text-center text-textSecondary font-brand-regular text-[13px]">
            {emptyMessage}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
