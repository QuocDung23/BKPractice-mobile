import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";
import Animated from "react-native-reanimated";

import { DetailHeader } from "@/components/ui";
import type { CourseChapter } from "@/domain/courses";
import { Brands } from "@/lib/themes";
import {
  ACTIVITY_FILTERS,
  ACTIVITY_TABS,
  ACTIVITY_TABS_ENTERING,
  ACTIVITY_TABS_EXITING,
  FILTERS_ENTERING,
  FILTERS_EXITING,
  type ChapterActivityFilter,
} from "./constant";

export type ChapterActivityTab = "problems" | "quizzes";

type ChapterDetailHeaderProps = {
  chapter: CourseChapter;
  courseTitle: string;
  activeTab: ChapterActivityTab;
  filter: ChapterActivityFilter;
  isDifficultyFilterOpen: boolean;
  onTabChange: (tab: ChapterActivityTab) => void;
  onFilterChange: (filter: ChapterActivityFilter) => void;
  onToggleDifficultyFilter: () => void;
  onBack: () => void;
};

export function ChapterDetailHeader({
  chapter,
  courseTitle,
  activeTab,
  filter,
  isDifficultyFilterOpen,
  onTabChange,
  onFilterChange,
  onToggleDifficultyFilter,
  onBack,
}: ChapterDetailHeaderProps): ReactElement {
  return (
    <View className="gap-3 bg-background px-5 pt-1 pb-4">
      <View className="-mx-5">
        <DetailHeader
          title={chapter.title}
          onBack={onBack}
          backLabel="Go back to course chapters"
        />
      </View>

      <View className="gap-1">
        {chapter.description ? (
          <Text
            numberOfLines={2}
            className="text-textSecondary font-brand-medium text-[12px] leading-[17px]"
          >
            {chapter.description}
          </Text>
        ) : null}
      </View>

      <View className="gap-3 rounded-[22px] border border-border bg-background p-4">
        <Text className="text-text font-brand-medium text-[14px]">
          Chapter contents
        </Text>
        <View className="flex-row gap-2">
          <View className="flex-1 flex-row items-center gap-2">
            <SymbolView
              name={{
                ios: "chevron.left.forwardslash.chevron.right",
                android: "code",
                web: "code",
              }}
              size={15}
              tintColor={Brands.colors.primary}
            />
            <Text className="text-textSecondary font-brand-monoMedium text-[10px]">
              {chapter.problems.length}{" "}
              {chapter.problems.length === 1 ? "problem" : "problems"}
            </Text>
          </View>
          <View className="flex-1 flex-row items-center gap-2">
            <SymbolView
              name={{ ios: "checkmark.circle", android: "quiz", web: "quiz" }}
              size={15}
              tintColor={Brands.colors.primary}
            />
            <Text className="text-textSecondary font-brand-monoMedium text-[10px]">
              {chapter.quizzes.length}{" "}
              {chapter.quizzes.length === 1 ? "quiz" : "quizzes"}
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row items-center justify-between gap-2">
        {isDifficultyFilterOpen ? (
          <Animated.View
            key="difficulty-filters"
            entering={FILTERS_ENTERING}
            exiting={FILTERS_EXITING}
            className="min-w-0 flex-1"
          >
            <View className="flex-row flex-wrap items-center gap-1.5">
              {ACTIVITY_FILTERS.map((option) => {
                const selected = filter === option;
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => onFilterChange(option)}
                    className={`min-h-9 items-center justify-center rounded-xl border px-2.5 ${
                      selected
                        ? "border-primary bg-primary"
                        : "border-border bg-surface"
                    }`}
                  >
                    <Text
                      className={`font-brand-medium text-[9px] ${
                        selected ? "text-surface" : "text-textSecondary"
                      }`}
                    >
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>
        ) : (
          <Animated.View
            key="activity-tabs"
            entering={ACTIVITY_TABS_ENTERING}
            exiting={ACTIVITY_TABS_EXITING}
            className="min-w-0 flex-1"
          >
            <View className="flex-row items-center gap-2">
              {ACTIVITY_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <Pressable
                    key={tab.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => onTabChange(tab.id)}
                    className={`min-h-10 items-center justify-center rounded-2xl border px-[14px] ${
                      selected
                        ? "border-primary bg-primary"
                        : "border-border bg-resultRowBackground"
                    }`}
                  >
                    <Text
                      className={`font-brand-medium text-[11px] ${
                        selected ? "text-surface" : "text-textSecondary"
                      }`}
                    >
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Filter ${activeTab}`}
          accessibilityHint={`Current filter: ${filter}`}
          accessibilityState={{
            selected: isDifficultyFilterOpen || filter !== "All",
            expanded: isDifficultyFilterOpen,
          }}
          onPress={onToggleDifficultyFilter}
          className={`h-10 w-10 items-center justify-center rounded-2xl border ${
            isDifficultyFilterOpen || filter !== "All"
              ? "border-primary bg-primary"
              : "border-border bg-resultRowBackground"
          }`}
        >
          <SymbolView
            name={{
              ios: "slider.horizontal.3",
              android: "tune",
              web: "tune",
            }}
            size={18}
            tintColor={
              isDifficultyFilterOpen || filter !== "All"
                ? Brands.colors.surface
                : Brands.colors.primary
            }
          />
        </Pressable>
      </View>
    </View>
  );
}
