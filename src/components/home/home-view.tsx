import type { ReactElement } from "react";
import { ScrollView, View } from "react-native";

import {
  PrimaryTabScreen,
  useBottomNavigationPadding,
} from "@/components/navigation";
import { useHomeActivity } from "@/hooks/home";

import { HomeAchievement } from "./home-achievement";
import { HomeActivityHeatmap } from "./home-activity-heatmap";
import { HomeCourses } from "./home-courses";
import { HomeHeader } from "./home-header";
import { HomeInProgressQuizzes } from "./home-in-progress-quizzes";
import { HomeRecommendedQuiz } from "./home-recommended-quiz";

export function HomeView(): ReactElement {
  const bottomPadding = useBottomNavigationPadding();
  const activityRequest = useHomeActivity();

  return (
    <PrimaryTabScreen active="Home" className="bg-surface">
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <HomeHeader state={activityRequest.state} retry={activityRequest.retry} />
        <View className="px-5 pt-5 gap-[14px]">
          <HomeCourses />
          <HomeInProgressQuizzes />
          <HomeRecommendedQuiz />
          <HomeActivityHeatmap
            state={activityRequest.state}
            retry={activityRequest.retry}
          />
          <HomeAchievement />
        </View>
      </ScrollView>
    </PrimaryTabScreen>
  );
}
