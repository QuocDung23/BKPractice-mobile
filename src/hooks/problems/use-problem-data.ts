import type { LearningPage, LearningRequestResult } from '@/domain/learning';
import type {
  ProblemFilter,
  PublishedProblem,
  PublishedProblemDetail,
} from '@/domain/problems';
import { useLearningRequest } from '@/hooks/learning';
import { problemRepository } from '@/domain/problems';

export function usePublishedProblems(
  page: number,
  filter: ProblemFilter,
): LearningRequestResult<LearningPage<PublishedProblem>> {
  return useLearningRequest(`problems:${page}:${filter}`, (token) =>
    problemRepository.list(token, page, filter),
  );
}

export function usePublishedProblem(
  idOrSlug: string,
): LearningRequestResult<PublishedProblemDetail> {
  return useLearningRequest(`problem:${idOrSlug}`, (token) =>
    problemRepository.get(token, idOrSlug),
  );
}

