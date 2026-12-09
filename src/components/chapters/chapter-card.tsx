import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text } from "react-native";

import { ActivityCard } from "@/components/ui";
import type { CourseChapter } from "@/domain/courses";
import { Brands } from "@/lib/themes";

type ChapterCardProps = {
  chapter: CourseChapter;
  onPress: () => void;
};

export function ChapterCard({
  chapter,
  onPress,
}: ChapterCardProps): ReactElement {
  return (
    <ActivityCard
      accessibilityLabel={`Open chapter ${chapter.title}`}
      onPress={onPress}
      className="min-h-[76px] justify-between rounded-[22px] p-4"
      style={({ pressed }) => ({ opacity: pressed ? 0.82 : 1 })}
      contentClassName="gap-1"
      trailing={
        <SymbolView
          name={{
            ios: "chevron.right",
            android: "chevron_right",
            web: "chevron_right",
          }}
          size={16}
          tintColor={Brands.colors.textMuted}
        />
      }
    >
      <Text className="text-text font-brand-medium text-[16px] leading-[21px]">
        {chapter.title}
      </Text>
      {chapter.description ? (
        <Text
          numberOfLines={2}
          className="text-textSecondary font-brand-medium text-[12px] leading-[17px]"
        >
          {chapter.description}
        </Text>
      ) : null}
    </ActivityCard>
  );
}
