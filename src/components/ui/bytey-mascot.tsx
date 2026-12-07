import { Image, type ImageStyle } from "expo-image";
import { useEffect, useState, type ReactElement } from "react";
import { AccessibilityInfo, type StyleProp } from "react-native";

const poses = {
  splash: {
    animated: require("@/assets/images/bytey/splash.gif"),
    still: require("@/assets/images/bytey/splash.png"),
  },
  learn: {
    animated: require("@/assets/images/bytey/learn.gif"),
    still: require("@/assets/images/bytey/learn.png"),
    cropPosition: { left: "52.13%" },
  },
  practice: {
    animated: require("@/assets/images/bytey/practice.gif"),
    still: require("@/assets/images/bytey/practice.png"),
    cropPosition: { left: "47.06%" },
  },
  grow: {
    animated: require("@/assets/images/bytey/grow.gif"),
    still: require("@/assets/images/bytey/grow.png"),
  },
  signIn: {
    animated: require("@/assets/images/bytey/sign-in.gif"),
    still: require("@/assets/images/bytey/sign-in.png"),
  },
} as const;

type ByteyMascotProps = {
  pose: keyof typeof poses;
  style: StyleProp<ImageStyle>;
};

export function ByteyMascot({ pose, style }: ByteyMascotProps): ReactElement {
  const [reduceMotion, setReduceMotion] = useState(true);
  const art = poses[pose];
  const crop = "cropPosition" in art ? art.cropPosition : undefined;

  useEffect(() => {
    let ignoreInitialRead = false;
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (enabled) => {
      ignoreInitialRead = true;
      setReduceMotion(enabled);
    });
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (!ignoreInitialRead) setReduceMotion(enabled);
    }, () => {
      // Keep the still image when the system preference is unavailable.
    });
    return () => {
      ignoreInitialRead = true;
      subscription.remove();
    };
  }, []);

  return (
    <Image
      key={pose}
      source={reduceMotion ? art.still : art.animated}
      style={style}
      contentFit={crop ? "cover" : "contain"}
      contentPosition={crop}
      accessible={false}
      alt=""
    />
  );
}
