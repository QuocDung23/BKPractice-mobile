import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { ActivityCard, DifficultyBadge } from "@/components/ui";
import type { CourseChapterQuiz } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import type { QuizProgress, QuizProgressCollection } from "@/domain/quiz";
import { Brands } from "@/lib/themes";

import { DIFFICULTY_BADGES } from "./constant";

type ChapterQuizRowProps = {
  quiz: CourseChapterQuiz;
  progress: LearningRequest<QuizProgressCollection>;
};

function getQuizStatusBadge(
  quizProgress: QuizProgress | undefined,
  requestStatus: LearningRequest<QuizProgressCollection>["status"],
  isUnavailable: boolean,
): { label: string; className: string } | null {
  const neutralClass = "bg-resultRowBackground text-textSecondary";

  if (requestStatus === "loading") return { label: "Đang tải kết quả…", className: neutralClass };
  if (requestStatus === "error" || isUnavailable) {
    return { label: "Kết quả chưa tải được", className: neutralClass };
  }
  if (quizProgress?.completed) {
    return { label: "Hoàn thành", className: "bg-successBackground text-success" };
  }

  const attempt = quizProgress?.latestAttempt;
  if (attempt?.status === "IN_PROGRESS") {
    return {
      label: `Tiếp tục · ${attempt.answeredCount}/${attempt.totalQuestions}`,
      className: "bg-courseMint text-primary",
    };
  }
  if (quizProgress && quizProgress.attemptCount > 0) {
    return { label: "Chưa đạt", className: "bg-warningBackground text-warningText" };
  }
  return null;
}

export function ChapterQuizRow({
  quiz,
  progress,
}: ChapterQuizRowProps): ReactElement {
  const data = progress.status === "success" ? progress.data : undefined;
  const quizProgress = data?.progressByQuizId.get(quiz.id);
  const difficulty = data?.difficultyByQuizId.get(quiz.id);
  const badge = difficulty ? DIFFICULTY_BADGES[difficulty] : undefined;
  const status = getQuizStatusBadge(
    quizProgress,
    progress.status,
    data?.unavailableQuizIds.has(quiz.id) ?? false,
  );
  const attempt = quizProgress?.latestAttempt;
  const { completed, attemptCount } = quizProgress ?? {};
  const isNotStarted = !completed && attemptCount === 0 && !attempt;
  const hasFinishedAttempt = attempt?.status === "FINISHED" ||
    (attempt?.status === "IN_PROGRESS" && (attemptCount ?? 0) > 1);
  const bestScore = hasFinishedAttempt && quizProgress
    ? Math.round(quizProgress.bestPercentage)
    : undefined;
  const accessibilityLabel = [
    quiz.title,
    badge && `độ khó ${badge.label}`,
    isNotStarted ? "Chưa làm" : status?.label,
    bestScore !== undefined && `kết quả cao nhất ${bestScore} phần trăm`,
  ].filter(Boolean).join(", ");
  const iconBackgroundClass = completed
    ? "bg-successBackground"
    : isNotStarted
      ? "bg-courseMint"
      : "bg-primary";
  return (
    <ActivityCard
      accessibilityLabel={accessibilityLabel}
      onPress={() =>
        router.push({
          pathname: "/quiz-question",
          params: { quizId: quiz.id },
        })
      }
      className="min-h-[94px] rounded-[22px] p-4 active:opacity-[0.88]"
      contentClassName="gap-[7px]"
      leading={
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
                  ? { ios: "checkmark", android: "check", web: "check" }
                  : { ios: "play.fill", android: "play_arrow", web: "play_arrow" }
              }
              size={completed ? 16 : 13}
              tintColor={
                completed ? Brands.colors.success : Brands.colors.surface
              }
            />
          )}
        </View>
      }
    >
      <Text
        numberOfLines={2}
        className="text-text font-brand-medium text-[15px] leading-[20px]"
      >
        {quiz.title}
      </Text>
      <View className="min-h-[22px] flex-row flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <View className="flex-row flex-wrap items-center gap-1.5">
          {badge && <DifficultyBadge {...badge} variant="quiz" />}
          {status ? (
            <Text
              className={`rounded-[12px] px-[9px] py-[4px] font-brand-medium text-[10px] ${status.className}`}
            >
              {status.label}
            </Text>
          ) : null}
        </View>
        {bestScore !== undefined ? (
          <Text className="text-textSecondary font-brand-mono text-[10px]">
            Cao nhất {bestScore}%
          </Text>
        ) : null}
      </View>
    </ActivityCard>
  );
}
