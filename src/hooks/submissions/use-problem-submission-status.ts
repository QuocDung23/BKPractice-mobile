import { useIsFocused } from "expo-router";

import { AuthFailure } from "@/domain/auth";
import type { LearningRequestResult } from "@/domain/learning";
import type { ProblemSubmissionStatus } from "@/domain/submissions";
import { useLearningRequest } from "@/hooks/learning";
import { submissionRepository } from "@/domain/submissions";

export function useProblemSubmissionStatus(
  problemId: string | undefined,
): LearningRequestResult<ProblemSubmissionStatus> {
  const focused = useIsFocused();
  const activeProblemId = focused ? problemId : undefined;
  return useLearningRequest(
    activeProblemId ? `problem-submission-status:${activeProblemId}` : undefined,
    (token) => {
      if (!activeProblemId) {
        throw new AuthFailure("invalid_request", "Problem ID is missing.", 400);
      }
      return submissionRepository.getProblemStatus(token, activeProblemId);
    },
  );
}
