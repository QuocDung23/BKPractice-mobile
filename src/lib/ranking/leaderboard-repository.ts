import type {
  LeaderboardEntry,
  LeaderboardPage,
  LeaderboardPeriod,
  LeaderboardRepository,
} from "@/domain/ranking";
import {
  fetchLearning,
  readCount,
  readList,
  readObject,
  readOptionalText,
  readText,
} from "@/lib/learning";

function readDateTime(value: unknown): string {
  const dateTime = readText(value);
  if (
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(dateTime) ||
    !Number.isFinite(Date.parse(dateTime))
  ) {
    throw new Error("Expected an ISO date-time");
  }
  const date = dateTime.slice(0, 10);
  if (new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date) {
    throw new Error("Expected a valid calendar date");
  }
  return dateTime;
}

function readRank(value: unknown, allowUnranked: boolean): number | null {
  if (value === null && allowUnranked) return null;
  const rank = readCount(value);
  if (!rank) throw new Error("Expected a positive rank");
  return rank;
}

function readEntry(value: unknown, allowUnranked = false): LeaderboardEntry {
  const data = readObject(value);
  const entry: LeaderboardEntry = {
    userId: readText(data.userId),
    displayName: readText(data.displayName),
    avatar: readOptionalText(data.avatar),
    rank: readRank(data.rank, allowUnranked),
    xp: readCount(data.xp),
    solved: readCount(data.solved),
    quizzesPassed: readCount(data.quizzesPassed),
  };
  if (!entry.userId || (entry.rank === null && (entry.xp || entry.solved || entry.quizzesPassed))) {
    throw new Error("Invalid leaderboard entry");
  }
  return entry;
}

function decodeLeaderboard(
  value: unknown,
  requestedPeriod: LeaderboardPeriod,
  requestedLimit: number,
): LeaderboardPage {
  const data = readObject(value);
  if (data.period !== requestedPeriod) throw new Error("Unexpected leaderboard period");

  const from = readDateTime(data.from);
  const to = readDateTime(data.to);
  const generatedAt = readDateTime(data.generatedAt);
  if (Date.parse(from) >= Date.parse(to)) throw new Error("Invalid leaderboard period dates");

  const top = readList(data.top, (entry) => readEntry(entry));
  const rows = readList(data.rows, (entry) => readEntry(entry));
  const totalItems = readCount(data.totalItems);
  const page = readCount(data.page);
  const limit = readCount(data.limit);
  if (
    top.length > 3 ||
    rows.length > limit ||
    !page ||
    limit !== requestedLimit ||
    page > Math.max(1, Math.ceil(totalItems / limit))
  ) {
    throw new Error("Invalid leaderboard pagination");
  }

  const me = readEntry(data.me, true);
  return {
    period: requestedPeriod,
    from,
    to,
    generatedAt,
    top,
    rows,
    totalItems,
    page,
    limit,
    me,
  };
}

export const leaderboardRepository: LeaderboardRepository = {
  list(token, period, page, limit) {
    return fetchLearning(
      token,
      {
        path: `/api/leaderboard?period=${period}&page=${page}&limit=${limit}`,
      },
      (value) => decodeLeaderboard(value, period, limit),
    );
  },
};
