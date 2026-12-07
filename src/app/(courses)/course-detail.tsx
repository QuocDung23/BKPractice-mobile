import { Redirect, useLocalSearchParams } from "expo-router";
import type { ReactElement } from "react";

import { CourseDetailView } from "@/components/courses";

export default function CourseDetailRoute(): ReactElement {
  const { id, chapterId } = useLocalSearchParams<{
    id?: string | string[];
    chapterId?: string | string[];
  }>();

  return typeof id === "string" && id ? (
    <CourseDetailView
      id={id}
      chapterId={typeof chapterId === "string" ? chapterId : undefined}
    />
  ) : (
    <Redirect href="/courses" />
  );
}
