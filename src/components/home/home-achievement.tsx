import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { Brands } from "@/lib/themes";

export function HomeAchievement(): ReactElement {
  return (
    <View className="rounded-[22px] border-[1px] border-border bg-surface p-4 flex-row items-center gap-3">
      <View className="w-[45px] h-[45px] rounded-[16px] bg-homePink items-center justify-center">
        <SymbolView
          name={{
            ios: "trophy",
            android: "emoji_events",
            web: "emoji_events",
          }}
          size={25}
          tintColor={Brands.colors.homePinkText}
        />
      </View>
      <View className="flex-1 gap-1">
        <Text className="text-textSecondary font-brand-light text-[11px]">
          New achievement
        </Text>
        <Text className="text-text font-brand-regular text-[14px]">
          Achievement data unavailable
        </Text>
      </View>
      <SymbolView
        name={{
          ios: "chevron.right",
          android: "chevron_right",
          web: "chevron_right",
        }}
        size={22}
        tintColor={Brands.colors.textMuted}
      />
    </View>
  );
}
