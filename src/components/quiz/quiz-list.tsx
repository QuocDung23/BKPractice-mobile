import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import type { CourseChapterQuiz } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import type { ProblemFilter } from "@/domain/problems";
import type { QuizProgressCollection } from "@/domain/quiz";
import { Brands } from "@/lib/themes";

type ActivityFilter = ProblemFilter | "Done";

type QuizListProps = {
  quizzes: readonly CourseChapterQuiz[];
  filter: ActivityFilter;
  progress: LearningRequest<QuizProgressCollection>;
  retryProgress: () => void;
};

export function QuizList({
  quizzes,
  filter,
  progress,
  retryProgress,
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
  const hasUnavailableResults =
    Boolean(progressData?.unavailableQuizIds.size) ||
    progress.status === "error";
  const canRetry =
    progress.status === "error"
      ? progress.retryable
      : Boolean(progressData?.retryableQuizIds.size);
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
      {hasUnavailableResults ? (
        canRetry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retry loading quiz results"
            onPress={retryProgress}
            className="min-h-10 flex-row items-center justify-between rounded-[15px] bg-resultRowBackground px-3"
          >
            <Text className="text-textSecondary font-brand-regular text-[12px]">
              {progress.status === "error"
                ? progress.message
                : "Một số kết quả chưa tải được."}
            </Text>
            <Text className="text-primary font-brand-medium text-[12px]">
              Thử lại
            </Text>
          </Pressable>
        ) : (
          <View className="min-h-10 justify-center rounded-[15px] bg-resultRowBackground px-3">
            <Text className="text-textSecondary font-brand-regular text-[12px]">
              {progress.status === "error"
                ? progress.message
                : "Một số kết quả không khả dụng."}
            </Text>
          </View>
        )
      ) : null}
      {filteredQuizzes.map((quiz) => {
        const quizProgress = progressData?.progressByQuizId.get(quiz.id);
        const difficulty = progressData?.difficultyByQuizId?.get(quiz.id);
        const difficultyLabel =
          difficulty === "EASY"
            ? "Dễ"
            : difficulty === "MEDIUM"
              ? "Trung bình"
              : difficulty === "HARD"
                ? "Khó"
                : null;
        const difficultyClass =
          difficulty === "EASY"
            ? "bg-successBackground text-success"
            : difficulty === "MEDIUM"
              ? "bg-warningBackground text-warningText"
              : "bg-hardBackground text-hardText";
        const isUnavailable = progressData?.unavailableQuizIds.has(quiz.id);
        const isLoading = progress.status === "loading";
        const isInProgress = quizProgress?.latestAttempt?.status === "IN_PROGRESS";
        const completed = Boolean(quizProgress?.completed);
        const isNotStarted = Boolean(
          quizProgress &&
            !completed &&
            quizProgress.attemptCount === 0 &&
            !quizProgress.latestAttempt,
        );
        const hasFinishedAttempt = Boolean(
          quizProgress &&
            (quizProgress.latestAttempt?.status === "FINISHED" ||
              (isInProgress && quizProgress.attemptCount > 1)),
        );
        const status = isLoading
          ? "Đang tải kết quả…"
          : progress.status === "error" || isUnavailable
            ? "Kết quả chưa tải được"
            : completed
              ? "Hoàn thành"
              : isInProgress
                ? `Tiếp tục · ${quizProgress.latestAttempt?.answeredCount}/${quizProgress.latestAttempt?.totalQuestions}`
                : quizProgress && quizProgress.attemptCount > 0
                  ? "Chưa đạt"
                  : null;
        const statusClass = completed
          ? "bg-successBackground text-success"
          : isInProgress
            ? "bg-courseMint text-primary"
            : quizProgress && quizProgress.attemptCount > 0
              ? "bg-warningBackground text-warningText"
              : "bg-resultRowBackground text-textSecondary";
        const iconBackgroundClass = completed
          ? "bg-successBackground"
          : isNotStarted
            ? "bg-courseMint"
            : "bg-primary";
        return (
          <Pressable
            key={quiz.id}
            accessibilityRole="button"
            accessibilityLabel={`${quiz.title}${difficultyLabel ? `, độ khó ${difficultyLabel}` : ""}${isNotStarted ? ", Chưa làm" : status ? `, ${status}` : ""}${hasFinishedAttempt && quizProgress ? `, kết quả cao nhất ${Math.round(quizProgress.bestPercentage)} phần trăm` : ""}`}
            onPress={() =>
              router.push({
                pathname: "/quiz-question",
                params: { quizId: quiz.id },
              })
            }
            className="min-h-[94px] flex-row items-center gap-3 rounded-[22px] border border-border bg-surface p-4 active:opacity-[0.88]"
          >
            <View
              className={`h-10 w-10 items-center justify-center rounded-full ${iconBackgroundClass}`}
            >
              {isNotStarted ? (
                <View className="gap-[3px]">
                  <View className="h-[2.5px] w-[14px] rounded-full bg-primary" />
                  <View className="h-[2.5px] w-[14px] rounded-full bg-primary" />
                </View>
              ) : (
                <SymbolView
                  name={
                    completed
                      ? {
                          ios: "checkmark",
                          android: "check",
                          web: "check",
                        }
                      : {
                          ios: "play.fill",
                          android: "play_arrow",
                          web: "play_arrow",
                        }
                  }
                  size={completed ? 16 : 13}
                  tintColor={
                    completed ? Brands.colors.success : Brands.colors.surface
                  }
                />
              )}
            </View>
            <View className="min-w-0 flex-1 gap-[7px]">
              <Text
                numberOfLines={2}
                className="text-text font-brand-medium text-[15px] leading-[20px]"
              >
                {quiz.title}
              </Text>
              <View className="flex-row flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <View className="flex-row flex-wrap items-center gap-1.5">
                  {difficultyLabel ? (
                    <Text
                      className={`rounded-[12px] px-[9px] py-[4px] font-brand-medium font-bold text-[10px] ${difficultyClass}`}
                    >
                      {difficultyLabel}
                    </Text>
                  ) : null}
                  {status ? (
                    <Text
                      className={`rounded-[12px] px-[9px] py-[4px] font-brand-medium text-[10px] ${statusClass}`}
                    >
                      {status}
                    </Text>
                  ) : null}
                </View>
                {hasFinishedAttempt && quizProgress ? (
                  <Text className="text-textSecondary font-brand-mono text-[10px]">
                    Cao nhất {Math.round(quizProgress.bestPercentage)}%
                  </Text>
                ) : null}
              </View>
            </View>
          </Pressable>
        );
      })}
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
