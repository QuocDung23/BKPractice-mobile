import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { LearningStatus } from "@/components/ui";
import type { CourseChapterProblem, CourseProgress } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import type { ProblemFilter } from "@/domain/problems";
import { Brands } from "@/lib/themes";

type ActivityFilter = ProblemFilter | "Done";

type ProblemListProps = {
  problems: readonly CourseChapterProblem[];
  filter: ActivityFilter;
  progress: LearningRequest<CourseProgress>;
  retryProgress: () => void;
};

export function ProblemList({
  problems,
  filter,
  progress,
  retryProgress,
}: ProblemListProps): ReactElement {
  const completedProblemIds =
    progress.status === "success"
      ? new Set(
          progress.data.completedItems
            .filter((item) => item.type === "PROBLEM")
            .map((item) => item.itemId),
        )
      : new Set<string>();
  const filteredProblems = problems.filter(
    (problem) =>
      (filter === "All" ||
        filter === "Done" ||
        problem.difficulty.trim().toLowerCase() === filter.toLowerCase()) &&
      (filter !== "Done" || completedProblemIds.has(problem.id)),
  );

  if (filter === "Done" && problems.length > 0 && progress.status !== "success") {
    return (
      <LearningStatus
        state={progress}
        retry={retryProgress}
        empty="Problem progress is unavailable."
      />
    );
  }

  if (!filteredProblems.length) {
    const message = !problems.length
      ? "No problems in this chapter yet."
      : filter === "Done"
        ? "No completed problems in this chapter."
        : `No ${filter.toLowerCase()} problems in this chapter.`;
    return (
      <View className="items-center rounded-[22px] bg-resultRowBackground px-5 py-8">
        <Text className="text-center text-textSecondary font-brand-regular text-[13px]">
          {message}
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-3">
      {filteredProblems.map((problem) => {
        const completed = completedProblemIds.has(problem.id);
        return (
          <Pressable
            key={problem.id}
            accessibilityRole="button"
            accessibilityLabel={`${problem.title}, ${problem.problemType}, ${problem.difficulty}${progress.status === "success" ? `, ${completed ? "Done" : "Not done"}` : ""}`}
            accessibilityHint="Open problem"
            onPress={() =>
              router.push({
                pathname: "/problem-detail",
                params: { idOrSlug: problem.id },
              })
            }
            className="min-h-[76px] flex-row items-center gap-3 rounded-[22px] border border-border bg-surface p-4"
          >
            <View
              className={`h-12 w-12 items-center justify-center rounded-2xl ${completed ? "bg-successBackground" : "bg-courseMint"}`}
            >
              <SymbolView
                name={
                  completed
                    ? { ios: "checkmark", android: "check", web: "check" }
                    : {
                        ios: "chevron.left.forwardslash.chevron.right",
                        android: "code",
                        web: "code",
                      }
                }
                size={completed ? 18 : 20}
                tintColor={
                  completed ? Brands.colors.success : Brands.colors.primary
                }
              />
            </View>
            <View className="min-w-0 flex-1 gap-1">
              <Text
                numberOfLines={2}
                className="text-text font-brand-medium text-[15px] leading-[20px]"
              >
                {problem.title}
              </Text>
              <Text
                numberOfLines={1}
                className="text-textSecondary font-brand-monoMedium text-[9px] uppercase"
              >
                {problem.problemType} · {problem.difficulty}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
