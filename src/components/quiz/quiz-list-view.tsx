import { Redirect } from "expo-router";
import { useState, type ReactElement } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BottomNavigation, useBottomNavigationPadding } from "@/components/navigation";
import type { QuizTab } from "@/domain/quiz";
import { useAuthSession } from "@/stores/auth-session";

const TABS: readonly QuizTab[] = ["Assigned", "Practice", "Completed"];

export function QuizListView(): ReactElement {
  const bottomPadding = useBottomNavigationPadding();
  const [activeTab, setActiveTab] = useState<QuizTab>("Assigned");
  const { session } = useAuthSession();
  if (!session) return <Redirect href="/sign-in" />;

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-surface">
      <View className="bg-surface border-b-[1px] border-b-progressTrack px-5 pt-2">
        <View className="min-h-[50px] flex-row items-center justify-between">
          <Text className="text-text font-brand-regular text-[23px] tracking-[-0.5px]">
            Quizzes
          </Text>
        </View>
        <View className="flex-row gap-6 mt-1" accessibilityRole="tablist">
          {TABS.map((tab) => (
            <Pressable
              key={tab}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === tab }}
              onPress={() => setActiveTab(tab)}
              className={`min-h-[43px] justify-center border-b-[2px] ${activeTab === tab ? "border-b-primary" : "border-b-transparent"}`}
            >
              <Text
                className={`font-brand-regular text-[14px] ${activeTab === tab ? "text-text" : "text-textMuted"}`}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView
        className="flex-1 bg-background"
        contentContainerClassName="px-5 pt-4 gap-3"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="rounded-[20px] border-[1px] border-border bg-surface p-5 gap-[6px]">
          <Text className="text-text font-brand-medium text-[15px]">
            Quiz list unavailable
          </Text>
          <Text className="text-textSecondary font-brand-light text-[13px]">
            {activeTab} quizzes are currently unavailable.
          </Text>
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}
