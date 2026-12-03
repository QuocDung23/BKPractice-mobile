import type { ReactElement } from "react";
import { Text, View } from "react-native";

import type { LeaderboardEntry } from "@/domain/ranking";

import { formatXp } from "./ranking-formatters";
import { RankingAvatar } from "./ranking-avatar";

type RankingViewerCardProps = {
  viewer: LeaderboardEntry;
};

export function RankingViewerCard({
  viewer,
}: RankingViewerCardProps): ReactElement {
  return (
    <View className="px-3 pt-3 pb-2">
      <View className="bg-primary rounded-[18px] px-3 py-2.5 flex-row items-center gap-2.5">
        <Text className="text-surface font-brand-mono text-sm">
          {viewer.rank ?? "—"}
        </Text>
        <RankingAvatar
          displayName={viewer.displayName}
          avatar={viewer.avatar}
          size={36}
          containerClassName="w-9 h-9 rounded-full bg-surface items-center justify-center overflow-hidden"
          initialsClassName="text-primary font-brand-regular text-xs"
        />
        <View className="flex-1 gap-1">
          <Text numberOfLines={1} className="text-surface font-brand-regular text-xs">
            You · {viewer.displayName}
          </Text>
          <Text numberOfLines={1} className="text-[#C8E7DE] font-brand-light text-[10px]">
            {viewer.rank === null ? "Not ranked · " : ""}
            {viewer.solved} problems · {viewer.quizzesPassed} quizzes
          </Text>
        </View>
        <Text className="text-surface font-brand-mono text-xs">
          {formatXp(viewer.xp)} XP
        </Text>
      </View>
    </View>
  );
}
