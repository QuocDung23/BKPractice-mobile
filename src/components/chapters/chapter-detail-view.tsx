import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState, type ReactElement } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import type { CourseChapter, CourseProgress } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import { useFilterTransition } from "@/hooks/use-filter-transition";
import { useQuizProgress } from "@/hooks/quiz";

import { useLearningFilters, type ChapterActivityTab } from "@/stores/learning-filters";

import { ChapterActivityList } from "./chapter-activity-list";
import { ChapterDetailHeader } from "./chapter-detail-header";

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
  const filter = useLearningFilters(
    (state) => state.chapterFilters[chapter.id]?.[activeTab] ?? "All",
  );
  const resultsStyle = useFilterTransition(`${activeTab}:${filter}`);
  const setChapterFilter = useLearningFilters((state) => state.setChapterFilter);
  const [isDifficultyFilterOpen, setIsDifficultyFilterOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const quizProgress = useQuizProgress(chapter.quizzes.map((quiz) => quiz.id));
  const retryQuizProgress = quizProgress.retry;
  const hasFocused = useRef(false);
  useFocusEffect(
    useCallback(() => {
      if (hasFocused.current) retryQuizProgress();
      hasFocused.current = true;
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
          onToggleDifficultyFilter={() => setIsDifficultyFilterOpen((open) => !open)}
          onTabChange={setActiveTab}
          onFilterChange={(value) => setChapterFilter(chapter.id, activeTab, value)}
          onBack={onBack}
        />
        <Animated.ScrollView
          style={resultsStyle}
          key={activeTab}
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
        </Animated.ScrollView>
      </View>
    </SafeAreaView>
  );
}
