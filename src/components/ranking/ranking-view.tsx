import { useState, type ReactElement } from "react";
import { ScrollView, View } from "react-native";

import { PrimaryTabScreen, useBottomNavigationPadding } from "@/components/navigation";
import { LearningStatus } from "@/components/ui";
import type { LeaderboardPeriod } from "@/domain/ranking";
import { useLeaderboard } from "@/hooks/ranking";

import { RankingHeader } from "./ranking-header";
import { RankingList } from "./ranking-list";
import { RankingPodium } from "./ranking-podium";
import { RankingViewerCard } from "./ranking-viewer-card";

export function RankingView(): ReactElement {
  const bottomPadding = useBottomNavigationPadding();
  const [period, setPeriod] = useState<LeaderboardPeriod>("week");
  const [page, setPage] = useState(1);
  const { state, retry } = useLeaderboard(period, page);
  const leaderboard = state.status === "success" ? state.data : null;
  const viewer = leaderboard?.me;
  const viewerIsVisible = leaderboard
    ? [...leaderboard.top, ...leaderboard.rows].some(
        (entry) => entry.userId === leaderboard.me.userId,
      )
    : false;

  function changePeriod(): void {
    setPeriod((current) => (current === "week" ? "month" : "week"));
    setPage(1);
  }

  return (
    <PrimaryTabScreen active="Ranking" className="bg-surface">
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="bg-splash rounded-bl-[28px] rounded-br-[28px] px-3 pt-2 pb-4 overflow-hidden">
          <View
            pointerEvents="none"
            className="absolute w-20 h-20 rounded-full bg-homeHeaderAccent opacity-70 left-[-17px] top-[-28px]"
          />
          <RankingHeader period={period} onChangePeriod={changePeriod} />
          {leaderboard ? (
            <RankingPodium
              entries={leaderboard.top}
              viewerId={leaderboard.me.userId}
            />
          ) : null}
        </View>

        {state.status === "loading" || state.status === "error" ? (
          <View className="px-3 pt-5">
            <LearningStatus state={state} retry={retry} empty="" />
          </View>
        ) : null}

        {viewer && !viewerIsVisible ? <RankingViewerCard viewer={viewer} /> : null}

        {leaderboard && leaderboard.top.length === 0 && leaderboard.rows.length === 0 ? (
          <View className="px-3 pt-4">
            <LearningStatus
              state={state}
              retry={retry}
              empty="No XP rankings yet."
            />
          </View>
        ) : null}

        {leaderboard ? (
          <RankingList
            leaderboard={leaderboard}
            viewerId={leaderboard.me.userId}
            onPageChange={setPage}
          />
        ) : null}
      </ScrollView>
    </PrimaryTabScreen>
  );
}
