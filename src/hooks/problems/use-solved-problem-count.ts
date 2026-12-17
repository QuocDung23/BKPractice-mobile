import type { LearningRequestResult } from "@/domain/learning";
import { useLearningRequest } from "@/hooks/learning";
import { problemRepository } from "@/domain/problems";

export function useSolvedProblemCount(): LearningRequestResult<number> {
  return useLearningRequest("solved-problem-count", (token) =>
    problemRepository.countSolvedProblems(token),
  );
}
