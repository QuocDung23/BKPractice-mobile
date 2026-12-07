import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useLayoutEffect, type ReactElement, type ReactNode } from "react";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { SELECTION_SPRING } from "@/lib/selection-spring";

import { PRIMARY_TABS, type PrimaryTab } from "./bottom-navigation";

type PrimaryTabScreenProps = {
  active: PrimaryTab;
  className: string;
  children: ReactNode;
};

const SWIPE_SLOP = 12;
const SWIPE_DISTANCE = 48;
const FLICK_VELOCITY = 500;
const MAX_DRAG_OFFSET = 96;
const MAX_EDGE_OFFSET = 18;

export function PrimaryTabScreen({
  active,
  className,
  children,
}: PrimaryTabScreenProps): ReactElement {
  const tabIndex = PRIMARY_TABS.findIndex((tab) => tab.label === active);
  const lastTabIndex = PRIMARY_TABS.length - 1;
  const translateX = useSharedValue(0);
  const arrivalX = useSharedValue(0);
  const multiTouch = useSharedValue(false);
  const reduceMotion = useReducedMotion();
  const { tabFrom, swipeArrival } = useLocalSearchParams<{ tabFrom?: string; swipeArrival?: string }>();
  const previousIndex = PRIMARY_TABS.findIndex((tab) => tab.label === tabFrom);

  function openAdjacentTab(index: number): void {
    const next = PRIMARY_TABS[index];
    if (next) router.navigate({
      pathname: next.href,
      params: { tabFrom: active, swipeArrival: String(Date.now()) },
    });
  }

  const swipe = usePanGesture({
    activeOffsetX: [-SWIPE_SLOP, SWIPE_SLOP],
    failOffsetY: [-SWIPE_SLOP, SWIPE_SLOP],
    maxPointers: 1,
    onBegin: () => {
      "worklet";
      multiTouch.set(false);
    },
    onTouchesDown: ({ numberOfTouches }) => {
      "worklet";
      if (numberOfTouches > 1) multiTouch.set(true);
    },
    onActivate: () => {
      "worklet";
      cancelAnimation(translateX);
    },
    onUpdate: ({ translationX, numberOfPointers }) => {
      "worklet";
      if (reduceMotion || numberOfPointers !== 1 || multiTouch.get()) return;
      const direction = Math.sign(translationX);
      const target = tabIndex - direction;
      const canSwitch = target >= 0 && target <= lastTabIndex;
      const limit = canSwitch ? MAX_DRAG_OFFSET : MAX_EDGE_OFFSET;
      const distance = Math.max(0, Math.abs(translationX) - SWIPE_SLOP);
      translateX.set(direction * (limit * distance / (limit + distance)));
    },
    onDeactivate: ({ canceled, translationX, translationY, velocityX }) => {
      "worklet";
      const direction = Math.sign(translationX);
      const target = tabIndex - direction;
      const distance = Math.abs(translationX);
      const isFlick = Math.abs(velocityX) >= FLICK_VELOCITY &&
        Math.sign(velocityX) === direction;
      if (
        !canceled && !multiTouch.get() &&
        direction !== 0 &&
        target >= 0 && target <= lastTabIndex &&
        distance >= Math.abs(translationY) * 1.5 &&
        (distance >= SWIPE_DISTANCE || isFlick)
      ) {
        scheduleOnRN(openAdjacentTab, target);
        return;
      }
      translateX.set(withSpring(0, SELECTION_SPRING));
    },
  });

  useFocusEffect(
    useCallback(() => {
      translateX.set(0);
      return () => cancelAnimation(translateX);
    }, [translateX]),
  );

  useLayoutEffect(() => {
    if (reduceMotion || !swipeArrival || previousIndex < 0 || previousIndex === tabIndex) return;
    arrivalX.set(Math.sign(tabIndex - previousIndex) * 32);
    arrivalX.set(withSpring(0, SELECTION_SPRING));
    return () => arrivalX.set(0);
  }, [arrivalX, previousIndex, reduceMotion, swipeArrival, tabIndex]);

  const swipeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.get() + arrivalX.get() }],
  }));

  return (
    <SafeAreaView edges={["top", "left", "right"]} className={`flex-1 ${className}`}>
      <GestureDetector gesture={swipe} touchAction="pan-y">
        <Animated.View className="flex-1 overflow-hidden">
          <Animated.View style={[{ flex: 1 }, swipeStyle]}>
            {children}
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </SafeAreaView>
  );
}
