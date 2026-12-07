import { SymbolView } from "expo-symbols";
import { useState, type ReactElement } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { PrimaryTabScreen, useBottomNavigationPadding } from "@/components/navigation";
import {
  FeedbackBanner,
  FilterControl,
  LearningPagination,
  LearningStatus,
} from "@/components/ui";
import { getCourseActivityStatus } from "@/domain/courses";
import { useCourseActivity, usePublishedCourses } from "@/hooks/courses";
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
  const activityRequest = useCourseActivity(
    courseItems,
    courseItems.length > 0,
  );
  const activity =
    activityRequest.state.status === "success"
      ? activityRequest.state.data
      : null;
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

      <ScrollView
        className="flex-1 bg-background"
        contentContainerClassName="grow px-5 pt-4 gap-3"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
      >
        {state.status === "success" ? (
          <>
            {activeFilter !== "All" &&
            courseItems.length > 0 &&
            activityRequest.state.status !== "success" ? (
              <LearningStatus
                state={activityRequest.state}
                retry={activityRequest.retry}
                empty="Loading course activity."
                centered
              />
            ) : (
              <>
                {activity?.hasUnavailableProgress ||
                activityRequest.state.status === "error" ? (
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
                ) : null}
                {visibleCourses.length ? (
                  visibleCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      progress={
                        activityRequest.state.status === "loading"
                          ? undefined
                          : (activity?.progressByCourseId.get(course.id) ??
                            null)
                      }
                    />
                  ))
                ) : (
                  <LearningStatus
                    state={state}
                    retry={retry}
                    empty={
                      activeFilter === "All"
                        ? "No matching courses."
                        : "No courses match this filter on this page."
                    }
                    centered
                  />
                )}
              </>
            )}
            <LearningPagination
              {...state.data}
              onPageChange={(page) =>
                setSearch((current) => ({ ...current, page }))
              }
            />
          </>
        ) : (
          <LearningStatus
            state={state}
            retry={retry}
            empty="Courses are unavailable."
            centered
          />
        )}
      </ScrollView>
    </PrimaryTabScreen>
  );
}
