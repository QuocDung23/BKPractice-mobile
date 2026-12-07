import { useIsFocused } from "expo-router";
import { useState } from "react";

import { prioritizeCourses, type CourseWithProgress, type PublishedCourse } from "@/domain/courses";
import type { LearningPage, LearningRequestResult } from "@/domain/learning";

import { useAuthSession } from "@/stores/auth-session";

import { useCourseActivity } from "./use-course-activity";
import { usePublishedCourses } from "./use-published-courses";

export type PrioritizedCoursePage = Omit<LearningPage<PublishedCourse>, "items"> & {
  items: CourseWithProgress[];
  hasUnavailableProgress: boolean;
};

export function usePrioritizedCourses(): LearningRequestResult<PrioritizedCoursePage> {
  const focused = useIsFocused();
  const userId = useAuthSession().session?.user.userId;
  const [snapshot, setSnapshot] = useState<{
    userId: string;
    items: CourseWithProgress[];
  }>();
  const courseRequest = usePublishedCourses(1, "");
  const courses = courseRequest.state.status === "success" ? courseRequest.state.data : null;
  const courseItems = courses?.items ?? [];
  const activityRequest = useCourseActivity(courseItems, courseItems.length > 0);

  if (snapshot && (!focused || snapshot.userId !== userId)) {
    setSnapshot(undefined);
  }
  if (courseRequest.state.status !== "success") {
    return { state: courseRequest.state, retry: courseRequest.retry };
  }
  const coursePage = courseRequest.state.data;
  if (!coursePage.items.length) {
    return {
      state: {
        status: "success",
        data: { ...coursePage, items: [], hasUnavailableProgress: false },
      },
      retry: courseRequest.retry,
    };
  }

  if (activityRequest.state.status === "loading" && snapshot?.userId !== userId) {
    return { state: activityRequest.state, retry: activityRequest.retry };
  }

  const activity = activityRequest.state.status === "success" ? activityRequest.state.data : null;
  const currentItems = snapshot?.userId === userId ? snapshot?.items : undefined;
  const items = currentItems ?? prioritizeCourses(coursePage.items, activity?.progressByCourseId ?? new Map());
  if (focused && userId && !currentItems && activityRequest.state.status !== "loading") {
    setSnapshot({ userId, items });
  }

  return {
    state: {
      status: "success",
      data: {
        ...coursePage,
        items,
        hasUnavailableProgress: activity?.hasUnavailableProgress ?? (activityRequest.state.status === "error"),
      },
    },
    retry: activityRequest.retry,
  };
}
