export type LeaderboardPeriod = "week" | "month";

export type LeaderboardEntry = {
  userId: string;
  displayName: string;
  avatar: string | null;
  rank: number | null;
  xp: number;
  solved: number;
  quizzesPassed: number;
};

export type LeaderboardPage = {
  period: LeaderboardPeriod;
  from: string;
  to: string;
  generatedAt: string;
  top: LeaderboardEntry[];
  rows: LeaderboardEntry[];
  totalItems: number;
  page: number;
  limit: number;
  me: LeaderboardEntry;
};

export type LeaderboardRepository = {
  list(
    token: string,
    period: LeaderboardPeriod,
    page: number,
    limit: number,
  ): Promise<LeaderboardPage>;
};
