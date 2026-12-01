import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";
import { SymbolView } from "expo-symbols";

import type { LeaderboardPeriod } from "@/domain/ranking";
import { Brands } from "@/lib/themes";

type RankingHeaderProps = {
  period: LeaderboardPeriod;
  onChangePeriod: () => void;
};

export function RankingHeader({
  period,
  onChangePeriod,
}: RankingHeaderProps): ReactElement {
  const periodLabel = period === "week" ? "This week" : "This month";

  return (
    <View className="flex-row items-center justify-between h-8">
      <Text className="text-darkGreen font-brand-regular text-[20px] tracking-[-0.5px]">
        Ranking
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Change ranking period. Currently ${periodLabel.toLowerCase()}`}
        onPress={onChangePeriod}
        className="h-9 rounded-full bg-surfaceTranslucent px-3 flex-row items-center gap-1.5"
      >
        <SymbolView
          name={{ ios: "calendar", android: "calendar_month", web: "calendar_month" }}
          size={16}
          tintColor={Brands.colors.darkGreen}
        />
        <Text className="text-darkGreen font-brand-medium text-[12px]">
          {periodLabel}
        </Text>
      </Pressable>
    </View>
  );
}
