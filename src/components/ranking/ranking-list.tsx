import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { LearningPagination } from "@/components/ui";
import type { LeaderboardPage } from "@/domain/ranking";

import { formatXp } from "./ranking-formatters";
import { RankingAvatar } from "./ranking-avatar";

type RankingListProps = {
  leaderboard: LeaderboardPage;
  viewerId: string;
  onPageChange: (page: number) => void;
};

export function RankingList({
  leaderboard,
  viewerId,
  onPageChange,
}: RankingListProps): ReactElement {
  return (
    <>
      {leaderboard.rows.length > 0 ? (
        <View className="px-3 gap-1 pt-1 pb-2">
          {leaderboard.rows.map((entry) => (
            <View
              key={entry.userId}
              className="h-[58px] bg-surface border border-progressTrack rounded-2xl px-2.5 flex-row items-center gap-2"
            >
              <Text className="w-6 text-center text-textSecondary font-brand-monoMedium text-xs">
                {entry.rank}
              </Text>
              <RankingAvatar
                displayName={entry.displayName}
                avatar={entry.avatar}
                size={36}
                containerClassName="w-9 h-9 rounded-full bg-courseMint items-center justify-center overflow-hidden"
                initialsClassName="text-primary font-brand-regular text-[11px]"
              />
              <View className="flex-1">
                <Text className="text-text font-brand-medium text-xs" numberOfLines={1}>
                  {entry.userId === viewerId
                    ? `You · ${entry.displayName}`
                    : entry.displayName}
                </Text>
                <Text
                  className="text-textSecondary font-brand-light text-[10px]"
                  numberOfLines={1}
                >
                  {entry.quizzesPassed} quizzes · {entry.solved} problems
                </Text>
              </View>
              <Text className="text-text font-brand-monoMedium text-xs">
                {formatXp(entry.xp)} XP
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View className="px-3 pb-6">
        <LearningPagination
          page={leaderboard.page}
          pageSize={leaderboard.limit}
          total={leaderboard.totalItems}
          onPageChange={onPageChange}
        />
      </View>
    </>
  );
}
