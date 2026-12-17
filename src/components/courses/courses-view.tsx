import { SymbolView } from "expo-symbols";
import { useState, type ReactElement } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import Animated from "react-native-reanimated";

import { PrimaryTabScreen, useBottomNavigationPadding } from "@/components/navigation";
import {
  FeedbackBanner,
  FilterControl,
  LearningPagination,
  LearningStatus,
} from "@/components/ui";
import { getCourseActivityStatus } from "@/domain/courses";
import { useCourseActivity, usePublishedCourses } from "@/hooks/courses";
import { useFilterTransition } from "@/hooks/use-filter-transition";
import { Brands } from "@/lib/themes";
import { useLearningFilters } from "@/stores/learning-filters";

import { COURSE_FILTERS } from "./constant";
import { CourseCard } from "./course-card";

export function CoursesView(): ReactElement {
  const bottomPadding = useBottomNavigationPadding();
  const [search, setSearch] = useState({ page: 1, query: "" });
  const activeFilter = useLearningFilters((state) => state.courseFilter);
  const setCourseFilter = useLearningFilters((state) => state.setCourseFilter);
  const { state, retry } = usePublishedCourses(
    search.page,
    search.query.trim(),
  );
  const courseItems = state.status === "success" ? state.data.items : [];
  const activityRequest = useCourseActivity(courseItems.map(({ id }) => id));
  const activity =
    activityRequest.state.status === "success"
      ? activityRequest.state.data
      : null;
  const waitingForFilteredActivity =
    state.status === "success" &&
    activeFilter !== "All" &&
    courseItems.length > 0 &&
    activityRequest.state.status !== "success";
  const resultsStyle = useFilterTransition(
    activeFilter,
    state.status === "success" && !waitingForFilteredActivity,
  );
  const visibleCourses =
    activeFilter === "All"
      ? courseItems
      : courseItems.filter((course) => {
          return (
            getCourseActivityStatus(
              activity?.progressByCourseId.get(course.id) ?? null,
            ) === activeFilter
          );
        });

  return (
    <PrimaryTabScreen active="Courses" className="bg-background">
      <View className=" px-5 pb-4 gap-3">
        <Text
          accessibilityRole="header"
          className="text-darkGreen font-brand-regular text-[23px]"
        >
          Courses
        </Text>
        <View className="h-[50px] flex-row items-center gap-2 rounded-full border border-border bg-resultRowBackground px-4">
          <SymbolView
            name={{ ios: "magnifyingglass", android: "search", web: "search" }}
            size={19}
            tintColor={Brands.colors.textMuted}
          />
          <TextInput
            accessibilityLabel="Search courses"
            maxLength={200}
            autoCapitalize="none"
            onChangeText={(query) => setSearch({ page: 1, query })}
            placeholder="Search courses"
            placeholderTextColor={Brands.colors.textMuted}
            returnKeyType="search"
            value={search.query}
            className="h-full min-w-0 flex-1 text-text font-brand-regular"
          />
        </View>
        <FilterControl
          options={COURSE_FILTERS}
          value={activeFilter}
          onChange={(filter) => {
            setCourseFilter(filter);
            setSearch((current) => ({ ...current, page: 1 }));
          }}
        />
      </View>

      <Animated.FlatList
        style={resultsStyle}
        className="flex-1 bg-background"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: bottomPadding,
          gap: 12,
        }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        data={waitingForFilteredActivity ? [] : visibleCourses}
        keyExtractor={(course) => course.id}
        renderItem={({ item: course }) => (
          <CourseCard
            course={course}
            progress={
              activityRequest.state.status === "loading"
                ? undefined
                : (activity?.progressByCourseId.get(course.id) ?? null)
            }
          />
        )}
        ListHeaderComponent={
          state.status === "success" &&
          !waitingForFilteredActivity &&
          (activity?.hasUnavailableProgress ||
            activityRequest.state.status === "error") ? (
            <View className="gap-1">
              <FeedbackBanner
                tone="notice"
                message="Some course activity could not be loaded, so progress and filtered results may be incomplete."
              />
              <Pressable
                accessibilityRole="button"
                onPress={activityRequest.retry}
                hitSlop={8}
                className="self-start min-h-11 justify-center px-3"
              >
                <Text className="text-primary font-brand-medium text-[13px]">
                  Retry course activity
                </Text>
              </Pressable>
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          waitingForFilteredActivity ? (
            <LearningStatus
              state={activityRequest.state}
              retry={activityRequest.retry}
              empty="Loading course activity."
              centered
            />
          ) : (
            <LearningStatus
              state={state}
              retry={retry}
              empty={
                state.status !== "success"
                  ? "Courses are unavailable."
                  : activeFilter === "All"
                    ? "No matching courses."
                    : "No courses match this filter on this page."
              }
              centered
            />
          )
        }
        ListFooterComponent={
          state.status === "success" ? (
            <LearningPagination
              {...state.data}
              onPageChange={(page) =>
                setSearch((current) => ({ ...current, page }))
              }
            />
          ) : undefined
        }
      />
    </PrimaryTabScreen>
  );
}
