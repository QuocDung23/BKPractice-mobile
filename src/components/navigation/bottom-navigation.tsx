import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useCallback, useLayoutEffect, useRef, useState, type ReactElement } from "react";
import { I18nManager, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SELECTION_SPRING } from "@/lib/selection-spring";
import { Brands } from "@/lib/themes";

export const PRIMARY_TABS = [
  { label: "Home", ios: "house", android: "home", href: "/home" },
  { label: "Courses", ios: "book.closed", android: "menu_book", href: "/courses" },
  { label: "Ranking", ios: "chart.bar", android: "leaderboard", href: "/ranking" },
  { label: "Profile", ios: "person", android: "person", href: "/profile" },
] as const;

export type PrimaryTab = (typeof PRIMARY_TABS)[number]["label"];

type BottomNavigationProps = {
  active?: PrimaryTab;
};

const DOCK_GAP = 8;
const TAB_GAP = 4;

export function useBottomNavigationPadding(): number {
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  return bottom + 84 + Math.ceil(14 * Math.max(0, fontScale - 1));
}

export function BottomNavigation({
  active,
}: BottomNavigationProps): ReactElement {
  const activeIndex = PRIMARY_TABS.findIndex((tab) => tab.label === active);
  const { bottom } = useSafeAreaInsets();
  const [rowWidth, setRowWidth] = useState(0);
  const position = useSharedValue(activeIndex);
  const targetIndex = useRef(activeIndex);
  const tabWidth = Math.max(0, (rowWidth - TAB_GAP * (PRIMARY_TABS.length - 1)) / PRIMARY_TABS.length);
  const hasTabLayout = tabWidth > 0;
  const tabStep = (tabWidth + TAB_GAP) * (I18nManager.isRTL ? -1 : 1);

  const moveIndicator = useCallback((index: number): void => {
    if (index < 0 || targetIndex.current === index) return;
    targetIndex.current = index;
    position.set(withSpring(index, SELECTION_SPRING));
  }, [position]);

  useLayoutEffect(() => {
    moveIndicator(activeIndex);
  }, [activeIndex, moveIndicator]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * tabStep }],
  }));

  return (
    <View
      accessibilityRole="tablist"
      className="self-center rounded-full border border-border bg-surface p-1.5"
      style={[styles.dock, { bottom: bottom + DOCK_GAP }]}
    >
      <View
        className="flex-row"
        style={{ gap: TAB_GAP }}
        onLayout={({ nativeEvent: { layout } }) => setRowWidth(layout.width)}
      >
        {hasTabLayout && activeIndex >= 0 ? (
          <Animated.View
            pointerEvents="none"
            className="absolute inset-y-0 rounded-full bg-courseMint"
            style={[{ start: 0, width: tabWidth }, indicatorStyle]}
          />
        ) : null}
        {PRIMARY_TABS.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <Pressable
              key={tab.label}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected }}
              onPress={() => {
                if (selected) return;
                if (activeIndex === -1) {
                  router.navigate(tab.href);
                  return;
                }
                moveIndicator(index);
                router.navigate({
                  pathname: tab.href,
                  params: { tabFrom: active, swipeArrival: "" },
                });
              }}
              className={`min-h-12 flex-1 items-center justify-center gap-0.5 rounded-full px-1 py-1 active:opacity-70 ${!hasTabLayout && selected ? "bg-courseMint" : ""}`}
            >
              <SymbolView
                name={{ ios: tab.ios, android: tab.android, web: tab.android }}
                size={22}
                tintColor={selected ? Brands.colors.primary : Brands.colors.text}
              />
              <Text className="text-center font-brand-medium text-[11px] text-text">
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    position: "absolute",
    width: "92%",
    maxWidth: 440,
    boxShadow: "0 4px 14px rgba(31, 59, 51, 0.12)",
  },
});
