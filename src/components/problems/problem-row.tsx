import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { ActivityCard, DifficultyBadge } from "@/components/ui";

import type { PublishedProblem } from "@/domain/problems";
import { Brands } from "@/lib/themes";

type ProblemRowProps = { problem: PublishedProblem };

export function ProblemRow({ problem }: ProblemRowProps): ReactElement {
  const accepted = problem.solved;
  return (
    <ActivityCard
      accessibilityLabel={`${problem.title}, ${problem.difficulty}, ${accepted ? "Solved" : "Not solved"}`}
      onPress={() =>
        router.push({
          pathname: "/problem-detail",
          params: { idOrSlug: problem.id },
        })
      }
      className="min-h-[77px] rounded-[21px] px-[14px] py-[10px]"
      contentClassName="gap-[7px]"
      leading={
        <View
          className={`w-[34px] h-[34px] rounded-[17px] items-center justify-center ${accepted ? "bg-successBackground" : "bg-resultRowBackground"}`}
        >
          <SymbolView
            name={
              accepted
                ? {
                    ios: "checkmark.circle",
                    android: "check_circle",
                    web: "check_circle",
                  }
                : {
                    ios: "circle",
                    android: "radio_button_unchecked",
                    web: "radio_button_unchecked",
                  }
            }
            size={19}
            tintColor={accepted ? Brands.colors.success : Brands.colors.lockedText}
          />
        </View>
      }
      trailing={
        <SymbolView
          name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }}
          size={18}
          tintColor={Brands.colors.textMuted}
        />
      }
    >
      <Text
        className="text-text font-brand-medium text-[15px]"
        numberOfLines={1}
      >
        {problem.title}
      </Text>
      <View className="flex-row items-center gap-[7px]">
        <DifficultyBadge difficulty={problem.difficulty} variant="problem" />
        <View
          className={`rounded-[8px] px-[7px] py-[3px] ${accepted ? "bg-successBackground" : "bg-resultRowBackground"}`}
        >
          <Text
            className={`font-brand-medium text-[10px] ${accepted ? "text-success" : "text-textMuted"}`}
          >
            {accepted ? "Solved" : "Not solved"}
          </Text>
        </View>
        {problem.topics.length ? (
          <Text
            className="text-textMuted font-brand-light text-[11px] shrink"
            numberOfLines={1}
          >
            {problem.topics.join(", ")}
          </Text>
        ) : null}
      </View>
    </ActivityCard>
  );
}
