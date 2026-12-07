import { router } from "expo-router";
import type { ReactElement } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ChapterDetailView, CourseChaptersView } from "@/components/chapters";
import { LearningStatus } from "@/components/ui";
import type { CourseProgress } from "@/domain/courses";
import type { LearningRequest } from "@/domain/learning";
import { useCourseActivity, usePublishedCourse } from "@/hooks/courses";

import { CourseDetailHeader } from "./course-detail-header";

type CourseDetailViewProps = { id: string; chapterId?: string };

export function CourseDetailView({
  id,
  chapterId,
}: CourseDetailViewProps): ReactElement {
  const courseRequest = usePublishedCourse(id);
  const course =
    courseRequest.state.status === "success" ? courseRequest.state.data : null;
  const activityCourses = course
    ? [
        {
          id: course.id,
          slug: course.slug,
          title: course.title,
          chapterCount: course.chapters.length,
        },
      ]
    : [];
  const progressRequest = useCourseActivity(
    activityCourses,
    activityCourses.length > 0,
  );
  const selectedChapter = course?.chapters.find(
    (chapter) => chapter.id === chapterId,
  );
  const loadedActivityProgress =
    course && progressRequest.state.status === "success"
      ? progressRequest.state.data.progressByCourseId.get(course.id)
      : undefined;
  const activityProgress: LearningRequest<CourseProgress> = loadedActivityProgress
    ? { status: "success", data: loadedActivityProgress }
    : progressRequest.state.status === "success"
      ? {
          status: "error",
          message: "Course progress is unavailable.",
          retryable: true,
        }
      : progressRequest.state;

  if (course && selectedChapter) {
    return (
      <ChapterDetailView
        chapter={selectedChapter}
        courseTitle={course.title}
        activityProgress={activityProgress}
        retryActivityProgress={progressRequest.retry}
        onBack={() =>
          router.canGoBack()
            ? router.back()
            : router.replace({ pathname: "/course-detail", params: { id } })
        }
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 gap-3 bg-background">
        <CourseDetailHeader course={course} progressRequest={progressRequest} />

        {course ? (
          <ScrollView
            className="flex-1 bg-background"
            keyboardShouldPersistTaps="handled"
            contentContainerClassName="grow px-5 pt-3 pb-8 gap-3"
          >
            <CourseChaptersView
              chapters={course.chapters}
              onSelectChapter={(selectedChapterId) =>
                router.push({
                  pathname: "/course-detail",
                  params: { id, chapterId: selectedChapterId },
                })
              }
            />
          </ScrollView>
        ) : (
          <View className="flex-1 px-5">
            <LearningStatus
              {...courseRequest}
              empty="Course is unavailable."
              centered
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
