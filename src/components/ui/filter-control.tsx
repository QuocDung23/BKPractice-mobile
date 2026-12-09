import { useLayoutEffect, useRef, useState, type ReactElement } from "react";
import { Pressable, Text, View, type LayoutRectangle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { SELECTION_SPRING } from "@/lib/selection-spring";

type FilterControlProps<T extends string> = {
  options: readonly T[];
  value: T;
  labels?: Readonly<Record<T, string>>;
  onChange: (value: T) => void;
  variant?: keyof typeof FILTER_VARIANTS;
};

const FILTER_VARIANTS = {
  default: {
    container: "flex-row items-center gap-2",
    shape: "rounded-2xl",
    size: "min-h-10 px-[14px]",
    border: "border border-border",
    textSize: "font-brand-medium text-[11px]",
    background: "bg-resultRowBackground",
  },
  compact: {
    container: "flex-row flex-wrap items-center gap-1.5",
    shape: "rounded-xl",
    size: "min-h-9 px-2.5",
    border: "border border-border",
    textSize: "font-brand-medium text-[9px]",
    background: "bg-surface",
  },
  pill: {
    container: "flex-row items-center gap-2",
    shape: "rounded-[22px]",
    size: "min-h-11 px-[13px]",
    border: "",
    textSize: "font-brand-regular text-[12px]",
    background: "bg-resultRowBackground",
  },
};

export function FilterControl<T extends string>({
  options,
  value,
  labels,
  onChange,
  variant = "default",
}: FilterControlProps<T>): ReactElement {
  const [layouts, setLayouts] = useState<Partial<Record<T, LayoutRectangle>>>({});
  const target = layouts[value];
  const hasPosition = useRef(false);
  const indicator = useSharedValue<LayoutRectangle>({ x: 0, y: 0, width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!target) {
      hasPosition.current = false;
      return;
    }
    indicator.set(hasPosition.current ? withSpring(target, SELECTION_SPRING) : target);
    hasPosition.current = true;
  }, [indicator, target]);

  const indicatorStyle = useAnimatedStyle(() => {
    const { x, y, width, height } = indicator.get();
    return { left: x, top: y, width, height };
  });

  const { container, shape, size, border, textSize, background } = FILTER_VARIANTS[variant];

  return (
    <View className={container}>
      <View pointerEvents="none" className="absolute inset-0">
        {options.map((option) => {
          const layout = layouts[option];
          if (!layout) return null;
          return (
            <View
              key={option}
              className={`absolute ${shape} ${background}`}
              style={{ left: layout.x, top: layout.y, width: layout.width, height: layout.height }}
            />
          );
        })}
        {target ? (
          <Animated.View
            className={`absolute bg-primary ${shape}`}
            style={indicatorStyle}
          />
        ) : null}
      </View>
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className={`items-center justify-center ${size} ${shape} ${border} ${selected && !target ? "bg-primary" : ""}`}
            onLayout={({ nativeEvent: { layout } }) => {
              setLayouts((current) => ({ ...current, [option]: layout }));
            }}
            onPress={() => onChange(option)}
          >
            <Text
              numberOfLines={variant === "compact" ? undefined : 1}
              className={`${textSize} ${selected ? "text-surface" : "text-textSecondary"}`}
            >
              {labels?.[option] ?? option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
