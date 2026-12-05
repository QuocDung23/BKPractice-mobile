import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { Brands } from "@/lib/themes";

export function HomeRecommendedQuiz(): ReactElement {
  return (
    <View className="rounded-[22px] bg-practice p-4 gap-[9px] overflow-hidden">
      <View className="flex-row items-center gap-[7px]">
        <SymbolView
          name={{ ios: "bolt", android: "bolt", web: "bolt" }}
          size={20}
          tintColor={Brands.colors.homeBlueText}
        />
        <Text className="text-homeBlueText font-brand-regular text-[12px] tracking-[0.4px]">
          RECOMMENDED QUIZ
        </Text>
      </View>
      <Text className="text-text font-brand-regular text-[17px] tracking-[-0.3px]">
        Not available
      </Text>
      <Text className="text-homeBlueText font-brand-light text-[12px]">
        Quiz recommendation is unavailable.
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Start quiz"
        disabled
        accessibilityState={{ disabled: true }}
        className="self-start mt-[6px] h-[38px] rounded-[20px] bg-surface px-[15px] flex-row items-center gap-[6px]"
      >
        <Text className="text-primary font-brand-medium text-[13px]">
          Start quiz
        </Text>
        <SymbolView
          name={{
            ios: "arrow.right",
            android: "arrow_forward",
            web: "arrow_forward",
          }}
          size={18}
          tintColor={Brands.colors.primary}
        />
      </Pressable>
    </View>
  );
}
