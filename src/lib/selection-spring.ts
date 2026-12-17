import { ReduceMotion } from "react-native-reanimated";

export const SELECTION_SPRING = {
  damping: 30,
  stiffness: 340,
  overshootClamping: true,
  reduceMotion: ReduceMotion.System,
};
