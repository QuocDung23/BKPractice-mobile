import { Image } from "expo-image";
import { router, useFocusEffect, type Href } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useCallback, useRef, type ReactElement } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import {
  PrimaryTabScreen,
  useBottomNavigationPadding,
} from "@/components/navigation";
import { FeedbackBanner } from "@/components/ui";
import { useProfile, useSignOut } from "@/hooks/auth";
import { useSolvedProblemCount } from "@/hooks/problems";
import { useLeaderboard } from "@/hooks/ranking";
import { initialsOf } from "@/lib/profile";
import { Brands } from "@/lib/themes";
import { useAuthSession } from "@/stores/auth-session";
import { MENU } from "./constant";

export function ProfileView(): ReactElement {
  const bottomPadding = useBottomNavigationPadding();
  const { profile, isLoading, error, reload } = useProfile();
  const solvedProblems = useSolvedProblemCount();
  const leaderboard = useLeaderboard("week", 1);
  const retrySolvedProblems = solvedProblems.retry;
  const retryLeaderboard = leaderboard.retry;
  const { session } = useAuthSession();
  const { isSigningOut, submitSignOut } = useSignOut();
  const hasFocused = useRef(false);

  useFocusEffect(
    useCallback(() => {
      if (!hasFocused.current) {
        hasFocused.current = true;
        return;
      }
      reload();
      retrySolvedProblems();
      retryLeaderboard();
    }, [reload, retryLeaderboard, retrySolvedProblems]),
  );

  const displayName = profile?.displayName ?? "";
  const studentId = session?.user.studentId;
  const rankingData =
    leaderboard.state.status === "success" ? leaderboard.state.data : null;
  const rankValue =
    rankingData?.me.rank === null || rankingData === null
      ? "—"
      : `#${rankingData.me.rank}`;
  const statsError =
    solvedProblems.state.status === "error"
      ? solvedProblems.state
      : leaderboard.state.status === "error"
        ? leaderboard.state
        : null;
  const canRetryStats =
    (solvedProblems.state.status === "error" &&
      solvedProblems.state.retryable) ||
    (leaderboard.state.status === "error" && leaderboard.state.retryable);
  const stats = [
    {
      value:
        solvedProblems.state.status === "success"
          ? String(solvedProblems.state.data)
          : "—",
      label: "Solved",
    },
    { value: rankValue, label: "Current rank" },
    {
      value: rankingData ? String(rankingData.me.quizzesPassed) : "—",
      label: "Quizzes passed this week",
    },
  ];

  const retryStats = (): void => {
    if (solvedProblems.state.status === "error") solvedProblems.retry();
    if (leaderboard.state.status === "error") leaderboard.retry();
  };

  return (
    <PrimaryTabScreen active="Profile" className="bg-surface">
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="bg-learn rounded-bl-[28px] rounded-br-[28px] px-3 pt-2 pb-5 gap-2">
          <View className="h-9 flex-row items-center justify-between">
            <Text className="text-text font-brand-regular text-[20px] tracking-[-0.5px]">
              Profile
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Settings"
              className="w-10 h-10 items-center justify-center"
            >
              <SymbolView
                name={{
                  ios: "gearshape",
                  android: "settings",
                  web: "settings",
                }}
                size={21}
                tintColor={Brands.colors.text}
              />
            </Pressable>
          </View>
          <View className="flex-row items-center gap-3">
            <View className="w-[66px] h-[66px] rounded-full bg-homePink border-2 border-white items-center justify-center overflow-hidden">
              {profile?.avatar ? (
                <Image
                  accessibilityLabel="Your avatar"
                  source={profile.avatar}
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
              ) : isLoading && !profile ? (
                <ActivityIndicator
                  size="small"
                  color={Brands.colors.homePinkText}
                />
              ) : (
                <Text className="text-avatarText font-brand-regular text-xl">
                  {initialsOf(profile?.displayName ?? "")}
                </Text>
              )}
            </View>
            <View className="flex-1 gap-1">
              <Text
                accessibilityLabel={
                  displayName ? `Signed in as ${displayName}` : undefined
                }
                className="text-text font-brand-regular text-[17px]"
                numberOfLines={1}
              >
                {isLoading && !profile
                  ? "Loading profile…"
                  : displayName || "—"}
              </Text>
              {studentId ? (
                <Text className="text-textSecondary font-brand-mono text-[10px]">
                  Student · {studentId}
                </Text>
              ) : null}
              {profile?.bio ? (
                <Text
                  className="text-textSecondary font-brand-light text-[11px] leading-[16px]"
                  numberOfLines={2}
                >
                  {profile.bio}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        <View className="px-3 pt-3 gap-2">
          {error ? (
            <View className="gap-2">
              <FeedbackBanner message={error} tone="error" />
              <Pressable
                accessibilityRole="button"
                onPress={reload}
                className="h-[44px] rounded-[22px] border border-fieldBorder bg-surface items-center justify-center"
              >
                <Text className="text-primary font-brand-medium text-[13px]">
                  Try again
                </Text>
              </Pressable>
            </View>
          ) : null}

          {statsError ? (
            <View className="gap-2">
              <FeedbackBanner message={statsError.message} tone="error" />
              {canRetryStats ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={retryStats}
                  className="h-[44px] rounded-[22px] border border-fieldBorder bg-surface items-center justify-center"
                >
                  <Text className="text-primary font-brand-medium text-[13px]">
                    Try again
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}

          <View className="flex-row gap-2">
            {stats.map(({ value, label }) => (
              <View
                key={label}
                className="flex-1 rounded-[18px] border border-border bg-surface p-3 gap-1"
              >
                <Text className="text-primary font-brand-mono text-lg">
                  {value}
                </Text>
                <Text
                  numberOfLines={2}
                  className="text-textSecondary font-brand-light text-[10px]"
                >
                  {label}
                </Text>
              </View>
            ))}
          </View>

          <View className="bg-surface border border-border rounded-[20px] overflow-hidden">
            {MENU.map((item, index) => (
              <Pressable
                key={item.label}
                accessibilityRole="button"
                onPress={() =>
                  item.href ? router.push(item.href as Href) : undefined
                }
                className={`min-h-[54px] px-3 flex-row items-center gap-3 ${index < MENU.length - 1 ? "border-b border-[#F3F8F6]" : ""}`}
              >
                <View className="w-9 h-9 rounded-xl bg-componentBackground items-center justify-center">
                  <SymbolView
                    name={{
                      ios: item.ios,
                      android: item.android,
                      web: item.android,
                    }}
                    size={19}
                    tintColor={Brands.colors.primary}
                  />
                </View>
                <Text className="flex-1 text-text font-brand-regular text-xs">
                  {item.label}
                </Text>
                <SymbolView
                  name={{
                    ios: "chevron.right",
                    android: "chevron_right",
                    web: "chevron_right",
                  }}
                  size={18}
                  tintColor={Brands.colors.lockedText}
                />
              </Pressable>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{
              disabled: isSigningOut,
              busy: isSigningOut,
            }}
            disabled={isSigningOut}
            onPress={() => submitSignOut()}
            className={`h-12 rounded-2xl border border-errorBorder bg-errorBackground flex-row items-center justify-center gap-2 ${
              isSigningOut ? "opacity-[0.7]" : ""
            }`}
          >
            {isSigningOut ? (
              <ActivityIndicator size="small" color={Brands.colors.error} />
            ) : (
              <SymbolView
                name={{
                  ios: "rectangle.portrait.and.arrow.right",
                  android: "logout",
                  web: "logout",
                }}
                size={19}
                tintColor={Brands.colors.error}
              />
            )}
            <Text className="text-error font-brand-medium text-xs">
              {isSigningOut ? "Signing out…" : "Sign out"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </PrimaryTabScreen>
  );
}
