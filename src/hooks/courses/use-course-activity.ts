import { useQueries, useQueryClient } from "@tanstack/react-query";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

import { AuthFailure } from "@/domain/auth";
import type { CourseProgress } from "@/domain/courses";
import type { LearningRequestResult } from "@/domain/learning";
import { courseRepository } from "@/domain/courses";
import { useAuthSession } from "@/stores/auth-session";

export type CourseActivity = {
  progressByCourseId: ReadonlyMap<string, CourseProgress>;
  hasUnavailableProgress: boolean;
};

export function useCourseActivity(
  courseIds: readonly string[],
): LearningRequestResult<CourseActivity> {
  const { session, status } = useAuthSession();
  const client = useQueryClient();
  const userId = session?.user.userId;
  const ids = [...new Set(courseIds)];
  const idsKey = JSON.stringify(ids);
  const progress = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["courses", userId, "progress", id],
      queryFn: () => {
        if (!session) throw new AuthFailure("invalid_token", "Sign in again.", 401);
        return courseRepository.getProgress(session.tokens.accessToken, id);
      },
      enabled: status === "signedIn" && !!session,
      staleTime: 30_000,
      retry: false,
    })),
  });
  const refresh = useCallback((staleOnly: boolean) => {
    if (status !== "signedIn") return;
    const idsToRefresh = new Set<string>(JSON.parse(idsKey));
    void client.refetchQueries({
      queryKey: ["courses", userId, "progress"],
      type: "active",
      stale: staleOnly ? true : undefined,
      predicate: ({ queryKey }) =>
        typeof queryKey[3] === "string" && idsToRefresh.has(queryKey[3]),
    }, { cancelRefetch: false });
  }, [client, idsKey, status, userId]);

  useFocusEffect(useCallback(() => refresh(true), [refresh]));
  const retry = useCallback(() => refresh(false), [refresh]);

  if (!ids.length || status === "signedOut") return { state: { status: "idle" }, retry };
  if (progress.some((query) => query.isPending)) return { state: { status: "loading" }, retry };

  const progressByCourseId = new Map<string, CourseProgress>();
  for (const { data, error } of progress) {
    const unavailable =
      error instanceof AuthFailure && [401, 403, 404].includes(error.status);
    if (data && !unavailable) progressByCourseId.set(data.courseId, data);
  }
  return {
    state: {
      status: "success",
      data: {
        progressByCourseId,
        hasUnavailableProgress: progress.some((query) => query.isError),
      },
    },
    retry,
  };
}
