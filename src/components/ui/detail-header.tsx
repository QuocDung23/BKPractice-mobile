import { SymbolView } from "expo-symbols";
import type { ReactElement, ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

import { Brands } from "@/lib/themes";

type DetailHeaderProps = {
  title: string;
  onBack: () => void;
  backLabel: string;
  trailingAction?: ReactNode;
};

export function DetailHeader({
  title,
  onBack,
  backLabel,
  trailingAction,
}: DetailHeaderProps): ReactElement {
  return (
    <View className="min-h-[57px] flex-row items-center gap-1 bg-background px-2 py-1">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={backLabel}
        onPress={onBack}
        className="h-11 w-11 shrink-0 items-center justify-center rounded-full active:bg-resultRowBackground"
      >
        <SymbolView
          name={{ ios: "chevron.left", android: "arrow_back", web: "arrow_back" }}
          size={20}
          tintColor={Brands.colors.text}
        />
      </Pressable>
      <Text
        accessibilityRole="header"
        numberOfLines={2}
        className="min-w-0 flex-1 font-brand-regular text-[23px] text-text"
      >
        {title}
      </Text>
      {trailingAction}
    </View>
  );
}
