import type { ReactElement, ReactNode } from "react";
import { Pressable, type PressableProps, View } from "react-native";

type ActivityCardProps = Pick<PressableProps, "accessibilityLabel" | "onPress" | "style"> & {
  className: string;
  contentClassName: string;
  leading?: ReactElement;
  trailing?: ReactElement;
  children: ReactNode;
};

export function ActivityCard({
  className,
  contentClassName,
  leading,
  trailing,
  children,
  ...pressableProps
}: ActivityCardProps): ReactElement {
  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="button"
      className={`flex-row items-center gap-3 border border-border bg-surface ${className}`}
    >
      {leading}
      <View className={`min-w-0 flex-1 ${contentClassName}`}>{children}</View>
      {trailing}
    </Pressable>
  );
}
