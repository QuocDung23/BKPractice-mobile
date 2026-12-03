import type { ReactElement } from "react";
import { Text, View } from "react-native";
import { SymbolView } from "expo-symbols";

import type { LeaderboardEntry } from "@/domain/ranking";
import { Brands } from "@/lib/themes";

import { formatXp } from "./ranking-formatters";
import { RankingAvatar } from "./ranking-avatar";

type RankingPodiumProps = {
  entries: LeaderboardEntry[];
  viewerId: string;
};

export function RankingPodium({
  entries,
  viewerId,
}: RankingPodiumProps): ReactElement | null {
  if (entries.length === 0) return null;

  const positions = [
    entries.find((entry) => entry.rank === 2) ?? null,
    entries.find((entry) => entry.rank === 1) ?? null,
    entries.find((entry) => entry.rank === 3) ?? null,
  ];

  return (
    <View className="flex-row items-end justify-center gap-2 mt-3">
      {positions.map((entry, index) => {
        if (!entry) {
          return <View key={`empty-podium-${index}`} className="flex-1" />;
        }

        const place = entry.rank;
        const avatarColor =
          place === 2
            ? "bg-practice"
            : place === 1
              ? "bg-grow"
              : "bg-homePink";
        const initialsColor =
          place === 2
            ? "text-homeBlueText"
            : place === 1
              ? "text-growText"
              : "text-homePinkText";
        const podiumSize =
          place === 1
            ? "h-14 bg-surface"
            : place === 2
              ? "h-10 bg-surfaceTranslucent"
              : "h-8 bg-surfaceFaint";

        return (
          <View key={entry.userId} className="flex-1 items-center gap-1">
            {place === 1 ? (
              <SymbolView
                name={{ ios: "rosette", android: "workspace_premium", web: "workspace_premium" }}
                size={20}
                tintColor={Brands.colors.homeOrange}
              />
            ) : (
              <View className="h-5" />
            )}
            <RankingAvatar
              displayName={entry.displayName}
              avatar={entry.avatar}
              size={48}
              containerClassName={`w-12 h-12 rounded-full border-2 border-white items-center justify-center overflow-hidden ${avatarColor}`}
              initialsClassName={`${initialsColor} font-brand-medium text-[13px]`}
            />
            <Text
              numberOfLines={1}
              className="text-darkGreen font-brand-medium text-[10px]"
            >
              {entry.userId === viewerId
                ? `You · ${entry.displayName}`
                : entry.displayName}
            </Text>
            <Text
              numberOfLines={1}
              className="text-textSecondary font-brand-mono text-[8px]"
            >
              {entry.quizzesPassed} quizzes · {entry.solved} problems
            </Text>
            <View
              className={`w-full rounded-t-[14px] items-center justify-center gap-0.5 ${podiumSize}`}
            >
              <Text className="text-primary font-brand-mono text-[16px]">
                {place}
              </Text>
              <Text className="text-textSecondary font-brand-mono text-[9px]">
                {formatXp(entry.xp)} XP
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}
