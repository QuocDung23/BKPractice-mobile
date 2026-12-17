import type {
  LeaderboardPage,
  LeaderboardPeriod,
} from "@/domain/ranking";
import type { LearningRequestResult } from "@/domain/learning";
import { useLearningRequest } from "@/hooks/learning";
import { leaderboardRepository } from "@/domain/ranking";
import { useAuthSession } from "@/stores/auth-session";

const PAGE_SIZE = 10;

export function useLeaderboard(
  period: LeaderboardPeriod,
  page: number,
  enabled = true,
): LearningRequestResult<LeaderboardPage> {
  const { session } = useAuthSession();
  const key = enabled && session
    ? `leaderboard:${session.user.userId}:${period}:${page}`
    : undefined;
  return useLearningRequest(key, (token) =>
    leaderboardRepository.list(token, period, page, PAGE_SIZE),
  );
}
