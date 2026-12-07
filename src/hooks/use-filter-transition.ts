import { useLayoutEffect, useRef } from "react";
import type { ViewStyle } from "react-native";
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { SELECTION_SPRING } from "@/lib/selection-spring";

export function useFilterTransition(
  filter: string,
  resultsReady = true,
): ReturnType<typeof useAnimatedStyle<ViewStyle>> {
  const shownFilter = useRef(filter);
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(1);

  useLayoutEffect(() => {
    if (!resultsReady || shownFilter.current === filter) return;
    shownFilter.current = filter;
    if (reduceMotion) return;

    progress.set(0);
    progress.set(withSpring(1, SELECTION_SPRING));
  }, [filter, progress, reduceMotion, resultsReady]);

  return useAnimatedStyle(() => {
    const remaining = 1 - progress.get();
    return {
      opacity: 1 - remaining * 0.65,
      transform: [{ translateY: remaining * 12 }],
    };
  });
}
