import { StatusBar } from "expo-status-bar";
import { useEffect, useState, type ReactElement } from "react";
import {
  Animated,
  Easing,
  Image,
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useReducedMotion } from "react-native-reanimated";

import { Brands } from "@/lib/themes";

const MASCOT_POSES = [
  require("../../assets/images/ranking-rank-up-0.jpg"),
  require("../../assets/images/ranking-rank-up-1.jpg"),
] as const;

const CONFETTI_COLORS = [
  Brands.colors.homeOrange,
  Brands.colors.primary,
  Brands.colors.darkGreen,
  Brands.colors.lessonAccent,
] as const;

const CONFETTI = Array.from({ length: 14 }, (_, index) => ({
  x: (index % 2 === 0 ? -1 : 1) * (64 + ((index * 29) % 108)),
  y: -96 - ((index * 31) % 142),
  rotation: (index % 2 === 0 ? -1 : 1) * (150 + index * 27),
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length] ?? Brands.colors.homeOrange,
  width: 5 + (index % 3),
  height: 8 + (index % 4),
}));

const FIREWORKS = Array.from({ length: 32 }, (_, index) => {
  const wave = Math.floor(index / 16);
  const position = index % 16;
  const ray = position % 8;
  const angle = (ray / 8) * Math.PI * 2;
  const distance = 42 + (ray % 3) * 12;
  return {
    side: position < 8 ? "left" : "right",
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    rotation: `${ray * 45}deg`,
    color: CONFETTI_COLORS[ray % CONFETTI_COLORS.length] ?? Brands.colors.primary,
    start: 0.1 + wave * 0.38 + (ray % 4) * 0.018,
  };
});

type RankUpCelebrationProps = {
  rank: number;
  xpAwarded: number;
  onClose: () => void;
  forceMotionForPreview?: boolean;
};

export function RankUpCelebration({
  rank,
  xpAwarded,
  onClose,
  forceMotionForPreview = false,
}: RankUpCelebrationProps): ReactElement {
  const reduceMotion = useReducedMotion() && !forceMotionForPreview;
  const [progress] = useState(() => new Animated.Value(reduceMotion ? 1 : 0));

  useEffect(() => {
    if (reduceMotion) {
      progress.setValue(1);
      return;
    }

    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 1750,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, reduceMotion]);

  const ringScale = (start: number) => progress.interpolate({
    inputRange: [start, Math.min(start + 0.48, 0.9), 1],
    outputRange: [0.72, 1.62, 1.62],
    extrapolate: "clamp",
  });
  const ringOpacity = (start: number) => progress.interpolate({
    inputRange: [start, start + 0.08, Math.min(start + 0.48, 0.9), 1],
    outputRange: [0, 0.72, 0, 0],
    extrapolate: "clamp",
  });
  const titleOpacity = progress.interpolate({
    inputRange: [0.3, 0.48, 1],
    outputRange: [0, 1, 1],
    extrapolate: "clamp",
  });
  const xpOpacity = progress.interpolate({
    inputRange: [0.46, 0.64, 1],
    outputRange: [0, 1, 1],
    extrapolate: "clamp",
  });
  const buttonOpacity = progress.interpolate({
    inputRange: [0.68, 0.88, 1],
    outputRange: [0, 1, 1],
    extrapolate: "clamp",
  });

  return (
    <Modal
      visible
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        accessibilityViewIsModal
        className="flex-1 bg-learn"
      >
        <StatusBar style="dark" animated />
        <SafeAreaView className="flex-1 bg-learn">
          {!reduceMotion ? (
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="absolute inset-0"
            >
              {CONFETTI.map((piece, index) => {
                const start = 0.1 + (index % 7) * 0.012;
                const opacity = progress.interpolate({
                  inputRange: [start, start + 0.12, start + 0.72, 1],
                  outputRange: [0, 1, 0, 0],
                  extrapolate: "clamp",
                });
                const translateX = progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, piece.x],
                });
                const translateY = progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, piece.y],
                });
                const rotate = progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", `${piece.rotation}deg`],
                });
                return (
                  <Animated.View
                    key={index}
                    style={{
                      position: "absolute",
                      top: "52%",
                      left: "50%",
                      width: piece.width,
                      height: piece.height,
                      marginLeft: -3,
                      marginTop: -4,
                      borderRadius: 2,
                      backgroundColor: piece.color,
                      opacity,
                      transform: [{ translateX }, { translateY }, { rotate }],
                    }}
                  />
                );
              })}
              {FIREWORKS.map((spark, index) => {
                const opacity = progress.interpolate({
                  inputRange: [
                    spark.start,
                    spark.start + 0.035,
                    spark.start + 0.22,
                    spark.start + 0.36,
                  ],
                  outputRange: [0, 1, 0.65, 0.18],
                  extrapolate: "clamp",
                });
                const translateX = progress.interpolate({
                  inputRange: [spark.start, spark.start + 0.36],
                  outputRange: [0, spark.x],
                  extrapolate: "clamp",
                });
                const translateY = progress.interpolate({
                  inputRange: [spark.start, spark.start + 0.36],
                  outputRange: [0, spark.y],
                  extrapolate: "clamp",
                });
                const scale = progress.interpolate({
                  inputRange: [spark.start, spark.start + 0.035, spark.start + 0.36],
                  outputRange: [0.3, 1.3, 0.7],
                  extrapolate: "clamp",
                });
                return (
                  <Animated.View
                    key={`firework-${index}`}
                    style={{
                      position: "absolute",
                      top: "43%",
                      left: spark.side === "left" ? "12%" : "88%",
                      width: 5,
                      height: 14,
                      borderRadius: 999,
                      backgroundColor: spark.color,
                      opacity,
                      transform: [
                        { translateX },
                        { translateY },
                        { rotate: spark.rotation },
                        { scale },
                      ],
                    }}
                  />
                );
              })}
            </View>
          ) : (
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="absolute inset-0"
            >
              {FIREWORKS.slice(0, 16).map((spark, index) => (
                <View
                  key={`static-firework-${index}`}
                  style={{
                    position: "absolute",
                    top: "43%",
                    left: spark.side === "left" ? "12%" : "88%",
                    width: 5,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: spark.color,
                    opacity: 0.35,
                    transform: [
                      { translateX: spark.x },
                      { translateY: spark.y },
                      { rotate: spark.rotation },
                      { scale: 0.85 },
                    ],
                  }}
                />
              ))}
            </View>
          )}

          <View
            pointerEvents="box-none"
            className="absolute bottom-6 left-6 right-6 items-center"
          >
            <Animated.View
              className="w-full max-w-[360px]"
              style={{ opacity: buttonOpacity }}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Tiếp tục"
                accessibilityHint="Đóng hiệu ứng và quay lại kết quả quiz"
                onPress={onClose}
                className="min-h-[54px] w-full items-center justify-center rounded-[18px] bg-primary active:opacity-80"
              >
                <Text className="font-brand-medium text-[16px] text-surface">
                  Tiếp tục
                </Text>
              </Pressable>
            </Animated.View>
          </View>
        </SafeAreaView>

        <View
          pointerEvents="box-none"
          className="absolute left-6 right-6 items-center"
          style={{ top: "27%" }}
        >
          <View className="w-full max-w-[360px] items-center">
            <View className="relative h-[248px] w-[248px] items-center justify-center">
              {[0.12, 0.24].map((start) => (
                <Animated.View
                  key={start}
                  pointerEvents="none"
                  style={{
                    position: "absolute",
                    width: 190,
                    height: 190,
                    borderRadius: 95,
                    borderWidth: 3,
                    borderColor: Brands.colors.homeOrange,
                    opacity: ringOpacity(start),
                    transform: [{ scale: ringScale(start) }],
                  }}
                />
              ))}
              <Animated.View
                style={{
                  width: 172,
                  height: 172,
                  overflow: "hidden",
                  borderRadius: 86,
                  borderWidth: 6,
                  borderColor: Brands.colors.homeOrange,
                  backgroundColor: "#294DA8",
                  opacity: progress.interpolate({
                    inputRange: [0.08, 0.28, 1],
                    outputRange: [0, 1, 1],
                    extrapolate: "clamp",
                  }),
                }}
              >
                <Image
                  accessibilityLabel="Mascot celebrating your new rank"
                  source={MASCOT_POSES[rank % MASCOT_POSES.length]}
                  resizeMode="cover"
                  className="h-full w-full"
                />
              </Animated.View>
              <Animated.View
                accessibilityLabel={`New weekly rank ${rank}`}
                style={{
                  position: "absolute",
                  right: 14,
                  bottom: 17,
                  width: 68,
                  height: 68,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 4,
                  borderColor: Brands.colors.surface,
                  borderRadius: 34,
                  backgroundColor: Brands.colors.homeOrange,
                  opacity: progress.interpolate({
                    inputRange: [0.48, 0.66, 1],
                    outputRange: [0, 1, 1],
                    extrapolate: "clamp",
                  }),
                }}
              >
                <Text className="text-[18px] font-brand-medium text-[#553500]">
                  #{rank}
                </Text>
              </Animated.View>
            </View>

            <Animated.View
              className="mt-3 items-center"
              style={{
                opacity: titleOpacity,
              }}
            >
              <Text
                accessibilityRole="header"
                className="text-center font-brand-medium text-[27px] tracking-[-0.5px] text-darkGreen"
              >
                Bạn đã thăng hạng!
              </Text>
              <Text className="mt-2 text-center font-brand-regular text-[15px] text-textSecondary">
                Hạng tuần mới: #{rank}
              </Text>
            </Animated.View>

            <Animated.View
              accessibilityLabel={`Bạn nhận được ${xpAwarded} XP`}
              className="mt-5 rounded-[16px] border border-border bg-surface px-5 py-3"
              style={{ opacity: xpOpacity }}
            >
              <Text className="font-brand-monoMedium text-[17px] text-primary">
                +{xpAwarded} XP
              </Text>
            </Animated.View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
