import { useFocusEffect } from "expo-router";
import { useCallback, useState, type ReactElement } from "react";
import { ScrollView, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import type { CourseChapter, CourseProgress } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import { useQuizProgress } from "@/hooks/quiz";

import { ChapterActivityList } from "./chapter-activity-list";
import type { ChapterActivityFilter } from "./constant";
import {
  ChapterDetailHeader,
  type ChapterActivityTab,
} from "./chapter-detail-header";

type ChapterDetailViewProps = {
  chapter: CourseChapter;
  courseTitle: string;
  activityProgress: LearningRequest<CourseProgress>;
  retryActivityProgress: () => void;
  onBack: () => void;
};

export function ChapterDetailView({
  chapter,
  courseTitle,
  activityProgress,
  retryActivityProgress,
  onBack,
}: ChapterDetailViewProps): ReactElement {
  const [activeTab, setActiveTab] = useState<ChapterActivityTab>("problems");
  const [filter, setFilter] = useState<ChapterActivityFilter>("All");
  const [isDifficultyFilterOpen, setIsDifficultyFilterOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const quizProgress = useQuizProgress(
    chapter.quizzes.map((quiz) => quiz.id),
    activeTab === "quizzes",
  );
  const retryQuizProgress = quizProgress.retry;
  useFocusEffect(
    useCallback(() => {
      retryQuizProgress();
      retryActivityProgress();
    }, [retryActivityProgress, retryQuizProgress]),
  );

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      className="flex-1 bg-background"
    >
      <View className="flex-1 bg-background">
        <ChapterDetailHeader
          chapter={chapter}
          courseTitle={courseTitle}
          activeTab={activeTab}
          filter={filter}
          isDifficultyFilterOpen={isDifficultyFilterOpen}
          onTabChange={setActiveTab}
          onFilterChange={setFilter}
          onToggleDifficultyFilter={() =>
            setIsDifficultyFilterOpen((open) => !open)
          }
          onBack={onBack}
        />
        <ScrollView
          className="flex-1 bg-background"
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="grow gap-3 px-5 pt-4"
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        >
          <ChapterActivityList
            chapter={chapter}
            activeTab={activeTab}
            filter={filter}
            activityProgress={activityProgress}
            retryActivityProgress={retryActivityProgress}
            quizProgress={quizProgress}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
