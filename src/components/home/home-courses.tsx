import { router } from "expo-router";
import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { FeedbackBanner, LearningStatus } from "@/components/ui";
import { usePrioritizedCourses } from "@/hooks/courses";

import { getCourseIllustration } from "./constants";
import { HomeCourseCard } from "./home-course-card";

export function HomeCourses(): ReactElement {
  const courseRequest = usePrioritizedCourses();

  return (
    <>
      <View className="flex-row items-center justify-between mt-[2px]">
        <Text className="text-text font-brand-regular text-[17px] tracking-[-0.3px]">
          Your Course
        </Text>
        <Pressable
          accessibilityRole="link"
          onPress={() => router.navigate("/courses")}
          hitSlop={10}
          className="min-h-11 justify-center"
        >
          <Text className="text-primary font-brand-medium text-[12px]">
            All courses
          </Text>
        </Pressable>
      </View>
      {courseRequest.state.status === "success" &&
      (courseRequest.state.data.isLoadingProgress ||
        courseRequest.state.data.hasUnavailableProgress) ? (
        <View className="gap-1">
          <FeedbackBanner
            tone="notice"
            message={
              courseRequest.state.data.hasUnavailableProgress
                ? "Some course activity could not be loaded. Course order may be incomplete."
                : "Checking course activity…"
            }
          />
          {courseRequest.state.data.hasUnavailableProgress ? (
            <Pressable
              accessibilityRole="button"
              onPress={courseRequest.retry}
              hitSlop={8}
              className="self-start min-h-11 justify-center px-3"
            >
              <Text className="text-primary font-brand-medium text-[13px]">
                Retry course activity
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      <View className="flex-row flex-wrap justify-between gap-y-[14px]">
        {courseRequest.state.status === "success" ? (
          courseRequest.state.data.items.length === 0 ? (
            <View className="w-full">
              <LearningStatus
                state={courseRequest.state}
                retry={courseRequest.retry}
                empty="No courses available."
              />
            </View>
          ) : (
            courseRequest.state.data.items.slice(0, 4).map(({ course }) => {
              const illustration = getCourseIllustration(course.id);
              return (
                <HomeCourseCard
                  key={course.id}
                  course={course}
                  illustration={illustration.source}
                  prominentIllustration={illustration.prominent}
                />
              );
            })
          )
        ) : (
          <View className="w-full">
            <LearningStatus
              state={courseRequest.state}
              retry={courseRequest.retry}
              empty="No courses available."
            />
          </View>
        )}
      </View>
    </>
  );
}
