import type { ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

type FilterControlProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  compact?: boolean;
};

export function FilterControl<T extends string>({
  options,
  value,
  onChange,
  compact = false,
}: FilterControlProps<T>): ReactElement {
  return (
    <View className={compact ? "flex-row flex-wrap items-center gap-1.5" : "flex-row items-center gap-2"}>
      {options.map((option) => {
        const selected = option === value;
        const size = compact ? "min-h-9 rounded-xl px-2.5" : "min-h-10 rounded-2xl px-[14px]";
        const color = selected
          ? "border-primary bg-primary"
          : compact ? "border-border bg-surface" : "border-border bg-resultRowBackground";

        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className={`items-center justify-center border ${size} ${color}`}
            onPress={() => onChange(option)}
          >
            <Text
              numberOfLines={compact ? undefined : 1}
              className={`font-brand-medium ${compact ? "text-[9px]" : "text-[11px]"} ${selected ? "text-surface" : "text-textSecondary"}`}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
