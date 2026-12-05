import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { LearningStatus, MascotPlaceholder } from "@/components/ui";
import type { HomeActivity } from "@/domain/home";
import type { LearningRequestResult } from "@/domain/learning";
import { useProfile } from "@/hooks/auth";
import { initialsOf } from "@/lib/profile";
import { Brands } from "@/lib/themes";

export function HomeHeader({ state, retry }: LearningRequestResult<HomeActivity>): ReactElement {
  const { profile } = useProfile();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
  const currentWeekday =
    state.status === "success"
      ? (new Date(`${state.data.to}T00:00:00Z`).getUTCDay() + 6) % 7
      : null;

  return (
    <View className="bg-splash rounded-bl-[48px] rounded-br-[48px] px-5 pt-2 pb-6 overflow-hidden gap-[18px]">
      <View
        pointerEvents="none"
        className="absolute w-[150px] h-[150px] rounded-[75px] bg-homeHeaderAccent opacity-[0.75] right-[-40px] top-[-50px]"
      />
      <View className="flex-row items-center gap-[10px]">
        <View className="w-[42px] h-[42px] rounded-[21px] bg-homePink border-[1px] border-surface items-center justify-center overflow-hidden">
          {profile?.avatar ? (
            <Image
              accessibilityLabel="Your avatar"
              source={profile.avatar}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              cachePolicy="memory-disk"
            />
          ) : (
            <Text className="text-avatarText font-brand-regular text-[15px]">
              {initialsOf(profile?.displayName ?? "")}
            </Text>
          )}
        </View>
        <View className="flex-1 gap-[2px]">
          <Text className="text-splashText font-brand-light text-[12px]">
            {today}
          </Text>
          <Text className="text-darkGreen font-brand-regular text-[17px] tracking-[-0.3px]">
            {profile?.displayName
              ? `Hello, ${profile.displayName}!`
              : "Hello!"}
          </Text>
        </View>
        <View
          accessibilityLabel="Notifications unavailable"
          className="w-11 h-11 rounded-[22px] bg-surfaceTranslucent items-center justify-center"
        >
          <SymbolView
            name={{
              ios: "bell",
              android: "notifications",
              web: "notifications",
            }}
            size={22}
            tintColor={Brands.colors.darkGreen}
          />
        </View>
      </View>
    
      <View className="flex-row items-center gap-3">
        <MascotPlaceholder
          title="BYTEY"
          description="morning wave"
          width={78}
          height={88}
          compact
        />
        <View className="flex-1 gap-2">
          {state.status === "success" ? (
            <>
              <View className="min-h-[60px] rounded-[18px] bg-surface flex-row items-center px-3 gap-[9px]">
                <SymbolView
                  name={{
                    ios: "flame",
                    android: "local_fire_department",
                    web: "local_fire_department",
                  }}
                  size={26}
                  tintColor={Brands.colors.homeOrange}
                />
                <View className="flex-1">
                  <Text className="text-text font-brand-regular text-[15px]">
                    {state.data.currentStreakDays}-day
                    streak
                  </Text>
                  <Text className="text-textSecondary font-brand-light text-[11px]">
                    Your activity over the last 30 days
                  </Text>
                </View>
              </View>
              <View className="flex-row justify-between gap-1">
                {[
                  ["M", "Monday"],
                  ["T", "Tuesday"],
                  ["W", "Wednesday"],
                  ["T", "Thursday"],
                  ["F", "Friday"],
                  ["S", "Saturday"],
                  ["S", "Sunday"],
                ].map(([label, day], index) => (
                  <View
                    key={day}
                    accessible
                    accessibilityLabel={
                      index === currentWeekday ? `${day}, today` : day
                    }
                    className={`flex-1 h-[28px] rounded-full items-center justify-center ${
                      index === currentWeekday
                        ? "bg-primary"
                        : index < (currentWeekday ?? 0)
                          ? "bg-surface"
                          : "bg-surfaceTranslucent"
                    }`}
                  >
                    <Text
                      className={`font-brand-regular text-[11px] ${index === currentWeekday ? "text-surface" : "text-primary"}`}
                    >
                      {label}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <View className="rounded-[18px] bg-surface p-3">
              <LearningStatus
                state={state}
                retry={retry}
                empty="Activity is unavailable."
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}
