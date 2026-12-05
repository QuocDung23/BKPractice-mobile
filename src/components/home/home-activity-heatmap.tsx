import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { LearningStatus } from "@/components/ui";
import type { HomeActivity } from "@/domain/home";
import type { LearningRequestResult } from "@/domain/learning";
import { Brands } from "@/lib/themes";

const COLORS = ["#E7F1ED", "#A2DCCD", "#3D8D7A", "#226653"] as const;

export function HomeActivityHeatmap({
  state,
  retry,
}: LearningRequestResult<HomeActivity>): ReactElement {
  const days = state.status === "success" ? state.data.days.slice(-30) : [];
  const total = days.reduce((sum, day) => sum + day.activityCount, 0);

  return (
    <View className="rounded-[22px] border border-border bg-surface p-4 gap-3">
      <View className="flex-row items-center gap-2">
        <SymbolView
          name={{
            ios: "calendar",
            android: "calendar_month",
            web: "calendar_month",
          }}
          size={21}
          tintColor={Brands.colors.primary}
        />
        {state.status === "success" ? (
          <Text className="text-textSecondary font-brand-medium text-[12px]">
            {total} activities
          </Text>
        ) : null}
      </View>
      {state.status === "success" ? (
        <>
          <Text className="text-textSecondary font-brand-regular text-[12px]">
            {total === 0
              ? "No activity in the last 30 days."
              : "Your activity in the last 30 days."}
          </Text>
          <View className="gap-[6px]">
            {Array.from({ length: 3 }, (_, row) => (
              <View key={row} className="flex-row gap-[6px]">
                {days.slice(row * 10, row * 10 + 10).map((day) => (
                  <View
                    key={day.date}
                    accessible
                    accessibilityLabel={`${day.date}, ${day.activityCount} activities`}
                    className="rounded-[5px]"
                    style={{
                      flexBasis: 0,
                      flexGrow: 1,
                      flexShrink: 1,
                      aspectRatio: 1,
                      backgroundColor: COLORS[Math.min(day.activityCount, 3)],
                    }}
                  />
                ))}
              </View>
            ))}
          </View>
          <View
            className="flex-row items-center gap-[6px]"
            accessible
            accessibilityLabel="Activity intensity from none to three or more activities"
          >
            <Text className="text-textSecondary font-brand-regular text-[11px]">
              Less
            </Text>
            {COLORS.map((color) => (
              <View
                key={color}
                className="w-[10px] h-[10px] rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}
            <Text className="text-textSecondary font-brand-regular text-[11px]">
              More
            </Text>
          </View>
        </>
      ) : (
        <LearningStatus
          state={state}
          retry={retry}
          empty="Activity is unavailable."
        />
      )}
    </View>
  );
}
