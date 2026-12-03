import { useCallback, useEffect, useState } from "react";
import { useIsFocused } from "expo-router";

import { AuthFailure } from "@/domain/auth";
import type { SubmissionDetail } from "@/domain/submissions";
import { isSubmissionPending } from "@/domain/submissions";
import { describeLearningFailure } from "@/hooks/learning";
import { submissionRepository } from "@/lib/submissions";
import { useAuthSession } from "@/stores/auth-session";

export type SubmissionDetailRequest =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "pending"; data: SubmissionDetail }
  | { status: "success"; data: SubmissionDetail }
  | { status: "error"; message: string; retryable: boolean };

export type SubmissionDetailRequestResult = {
  state: SubmissionDetailRequest;
  retry: () => void;
};

type StoredRequest = {
  key: string;
  state: SubmissionDetailRequest;
};

export function useSubmissionDetail(
  submissionId: string | undefined,
): SubmissionDetailRequestResult {
  const focused = useIsFocused();
  const { session, status: sessionStatus } = useAuthSession();
  const userId = session?.user.userId;
  const accessToken = session?.tokens.accessToken;
  const [revision, setRevision] = useState(0);
  const [storedRequest, setStoredRequest] = useState<StoredRequest>();
  const requestKey = `${userId ?? ""}:${submissionId ?? ""}:${revision}`;

  useEffect(() => {
    if (!submissionId || !focused || sessionStatus !== "signedIn" || !accessToken) {
      return;
    }

    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const load = async (): Promise<void> => {
      try {
        const data = await submissionRepository.getDetail(accessToken, submissionId);
        if (!active) return;
        if (isSubmissionPending(data.status)) {
          setStoredRequest({ key: requestKey, state: { status: "pending", data } });
          timer = setTimeout(() => void load(), 5000);
        } else {
          setStoredRequest({ key: requestKey, state: { status: "success", data } });
        }
      } catch (error: unknown) {
        if (!active) return;
        const failure = describeLearningFailure(error);
        const unavailable =
          error instanceof AuthFailure && [403, 404].includes(error.status);
        setStoredRequest({
          key: requestKey,
          state: {
            status: "error",
            message: unavailable ? "That submission is unavailable." : failure.message,
            retryable: unavailable ? false : failure.retryable,
          },
        });
      }
    };

    void load();
    return () => {
      active = false;
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [accessToken, focused, requestKey, revision, sessionStatus, submissionId]);

  const retry = useCallback(() => setRevision((current) => current + 1), []);
  const state =
    !submissionId || sessionStatus === "signedOut"
      ? { status: "idle" as const }
      : sessionStatus !== "signedIn" || !focused
        ? { status: "loading" as const }
        : storedRequest?.key === requestKey
          ? storedRequest.state
          : { status: "loading" as const };

  return { state, retry };
}
