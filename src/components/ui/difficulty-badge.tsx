import type { ReactElement } from "react";
import { Text, View } from "react-native";

import type { ProblemDifficulty } from "@/domain/problems";

const COLORS = {
  Easy: { background: "bg-successBackground", text: "text-success" },
  Medium: { background: "bg-warningBackground", text: "text-warningText" },
  Hard: { background: "bg-hardBackground", text: "text-hardText" },
} satisfies Record<ProblemDifficulty, { background: string; text: string }>;

type DifficultyBadgeProps = {
  difficulty: ProblemDifficulty;
} & ({ variant: "problem" } | { variant: "quiz"; label: string });

export function DifficultyBadge(props: DifficultyBadgeProps): ReactElement {
  const { difficulty } = props;
  const { background, text } = COLORS[difficulty];

  if (props.variant === "quiz") {
    return (
      <Text className={`rounded-[12px] px-[9px] py-[4px] font-brand-medium font-bold text-[10px] ${background} ${text}`}>
        {props.label}
      </Text>
    );
  }

  return (
    <View className={`rounded-[8px] px-[7px] py-[3px] ${background}`}>
      <Text className={`font-brand-medium text-[10px] ${text}`}>{difficulty}</Text>
    </View>
  );
}
