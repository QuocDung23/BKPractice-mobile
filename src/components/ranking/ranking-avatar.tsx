import type { ReactElement } from "react";
import { Image, Text, View } from "react-native";

import { initialsOf } from "@/lib/profile";

type RankingAvatarProps = {
  displayName: string;
  avatar: string | null;
  size: 36 | 48;
  containerClassName: string;
  initialsClassName: string;
};

export function RankingAvatar({
  displayName,
  avatar,
  size,
  containerClassName,
  initialsClassName,
}: RankingAvatarProps): ReactElement {
  return (
    <View className={containerClassName}>
      {avatar?.trim() ? (
        <Image
          accessibilityLabel={`${displayName}'s avatar`}
          source={{ uri: avatar }}
          style={{ width: size, height: size }}
          resizeMode="cover"
        />
      ) : (
        <Text className={initialsClassName}>{initialsOf(displayName)}</Text>
      )}
    </View>
  );
}
