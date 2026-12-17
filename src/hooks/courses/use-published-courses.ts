import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

import { AuthFailure } from "@/domain/auth";
import type { PublishedCourse, PublishedCourseDetail } from "@/domain/courses";
import type { LearningPage, LearningRequestResult } from "@/domain/learning";
import { describeLearningFailure, useLearningRequest } from "@/hooks/learning";
import { courseRepository } from "@/domain/courses";
import { useAuthSession } from "@/stores/auth-session";

function getCourseListOptions(userId: string | undefined, token: string | undefined, page: number, query: string) {
  return queryOptions({
    queryKey: ["courses", userId, "list", page, query],
    queryFn: () => {
      if (!token) throw new AuthFailure("invalid_token", "Sign in again.", 401);
      return courseRepository.list(token, page, query);
    },
    staleTime: 60_000,
    retry: false,
  });
}

export function usePublishedCourses(page: number, query: string): LearningRequestResult<LearningPage<PublishedCourse>> {
  const { session, status } = useAuthSession();
  const client = useQueryClient();
  const userId = session?.user.userId;
  const token = session?.tokens.accessToken;
  useFocusEffect(useCallback(() => {
    if (status === "signedIn" && userId && token) {
      void client.prefetchQuery(getCourseListOptions(userId, token, page, query));
    }
  }, [client, page, query, status, token, userId]));
  const result = useQuery({
    ...getCourseListOptions(userId, token, page, query),
    enabled: status === "signedIn" && !!session,
  });
  const { data, error, refetch } = result;
  const retry = useCallback(() => { void refetch(); }, [refetch]);
  const unavailable =
    error instanceof AuthFailure && [401, 403, 404].includes(error.status);

  if (status === "signedOut") return { state: { status: "idle" }, retry };
  if (data && !unavailable) return { state: { status: "success", data }, retry };
  if (error) return { state: { status: "error", ...describeLearningFailure(error) }, retry };
  return { state: { status: "loading" }, retry };
}

export function usePrefetchPublishedCourses(): () => void {
  const client = useQueryClient();
  const { session, status } = useAuthSession();
  return () => {
    if (status === "signedIn" && session) {
      void client.prefetchQuery(getCourseListOptions(session.user.userId, session.tokens.accessToken, 1, ""));
    }
  };
}

export function usePublishedCourse(id: string): LearningRequestResult<PublishedCourseDetail> {
  return useLearningRequest(id, (token) => courseRepository.get(token, id));
}
