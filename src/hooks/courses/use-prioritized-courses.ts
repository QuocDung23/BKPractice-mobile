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
  const coursePage =
    courseRequest.state.status === "success" ? courseRequest.state.data : null;
  const activityRequest = useCourseActivity(coursePage?.items.map(({ id }) => id) ?? []);

  if (snapshot && (!focused || snapshot.userId !== userId)) {
    setSnapshot(undefined);
  }
  if (courseRequest.state.status !== "success") {
    return { state: courseRequest.state, retry: courseRequest.retry };
  }
  const page = courseRequest.state.data;
  const currentItems = snapshot?.userId === userId ? snapshot?.items : undefined;
  if (activityRequest.state.status === "loading" && !currentItems) {
    return { state: activityRequest.state, retry: activityRequest.retry };
  }

  const activity = activityRequest.state.status === "success" ? activityRequest.state.data : null;
  const items = page.items.length
    ? (currentItems ?? prioritizeCourses(page.items, activity?.progressByCourseId ?? new Map()))
    : [];
  if (focused && userId && !currentItems && items.length) {
    setSnapshot({ userId, items });
  }

  return {
    state: {
      status: "success",
      data: {
        ...page,
        items,
        hasUnavailableProgress: activity?.hasUnavailableProgress ?? (activityRequest.state.status === "error"),
      },
    },
    retry: page.items.length ? activityRequest.retry : courseRequest.retry,
  };
}
