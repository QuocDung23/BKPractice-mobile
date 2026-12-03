import { Redirect, router } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FeedbackBanner } from "@/components/ui";
import type {
  SubmissionResultViewProps,
} from "@/domain/submissions";
import { isSubmissionPublicId } from "@/domain/submissions";
import { useSubmissionDetail } from "@/hooks/submissions";
import { Brands } from "@/lib/themes";
import { useAuthSession } from "@/stores/auth-session";
import {
  calculateProblemXp,
  formatCreatedAt,
  formatExecutionLocation,
  statusPresentation,
} from "./constants";
import { SubmissionCodePane } from "./submission-code-pane";

export function SubmissionResultView({
  submissionId,
  problemDifficulty,
}: SubmissionResultViewProps): ReactElement {
  const { status: sessionStatus } = useAuthSession();
  const validSubmissionId = isSubmissionPublicId(submissionId)
    ? submissionId
    : undefined;
  const { state, retry } = useSubmissionDetail(validSubmissionId);
  const detail =
    state.status === "pending" || state.status === "success"
      ? state.data
      : null;

  if (sessionStatus === "signedOut") return <Redirect href="/sign-in" />;

  const unavailable = !validSubmissionId;
  const awardedXp = detail
    ? calculateProblemXp(detail, problemDifficulty)
    : null;
  const metrics = detail
    ? [
        awardedXp === null ? null : { label: "XP", value: String(awardedXp) },
        detail.runtimeMs === null
          ? null
          : { label: "Runtime", value: `${detail.runtimeMs} ms` },
        detail.memoryKb === null
          ? null
          : { label: "Memory", value: `${detail.memoryKb} KB` },
      ].filter(
        (metric): metric is { label: string; value: string } => metric !== null,
      )
    : [];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="min-h-[59px] flex-row items-center border-b-[1px] border-b-progressTrack bg-surface px-2">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center"
        >
          <SymbolView
            name={{
              ios: "arrow.left",
              android: "arrow_back",
              web: "arrow_back",
            }}
            size={21}
            tintColor={Brands.colors.text}
          />
        </Pressable>
        <View className="flex-1 gap-[2px]">
          <Text className="text-text font-brand-regular text-[16px]">
            Submission result
          </Text>
          {detail ? (
            <Text className="text-textSecondary font-brand-mono text-[10px]">
              {detail.kind} · {formatCreatedAt(detail.createdAt)}
            </Text>
          ) : null}
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-[15px] px-5 pt-[18px] pb-8"
      >
        {unavailable ? (
          <View className="flex-1 items-center justify-center rounded-[22px] border-[1px] border-border bg-surface px-5 py-8">
            <Text className="text-center text-textSecondary font-brand-regular text-[14px]">
              That submission is unavailable.
            </Text>
          </View>
        ) : state.status === "loading" || state.status === "idle" ? (
          <View className="flex-1 items-center justify-center gap-3 py-16">
            <ActivityIndicator color={Brands.colors.primary} />
            <Text className="text-textSecondary font-brand-regular text-[13px]">
              Loading submission…
            </Text>
          </View>
        ) : state.status === "error" ? (
          <View className="gap-3 rounded-[21px] border-[1px] border-border bg-surface p-4">
            <FeedbackBanner message={state.message} tone="error" />
            {state.retryable ? (
              <Pressable
                accessibilityRole="button"
                onPress={retry}
                className="min-h-11 items-center justify-center rounded-[14px] bg-learn px-4"
              >
                <Text className="text-primary font-brand-medium text-[13px]">
                  Try again
                </Text>
              </Pressable>
            ) : null}
          </View>
        ) : detail ? (
          <>
            <View
              className={`gap-3 rounded-[23px] p-[17px] ${statusPresentation[detail.status].cardClass}`}
            >
              <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1 gap-[4px]">
                  <Text className="text-resultTitle font-brand-regular text-[20px]">
                    {statusPresentation[detail.status].label}
                  </Text>
                  <Text className="text-resultText font-brand-mono text-[11px]">
                    {detail.kind} · {detail.status}
                  </Text>
                </View>
                {state.status === "pending" ? (
                  <ActivityIndicator color={Brands.colors.primary} />
                ) : null}
              </View>
              {detail.problemTitle ? (
                <Text className="text-resultText font-brand-regular text-[13px]">
                  {detail.problemTitle}
                </Text>
              ) : null}
              <Text className="text-resultText font-brand-mono text-[10px]">
                {formatCreatedAt(detail.createdAt)}
              </Text>
            </View>

            {state.status === "pending" ? (
              <View className="rounded-[17px] border-[1px] border-border bg-surface px-4 py-3">
                <Text className="text-textSecondary font-brand-regular text-[13px] leading-[19px]">
                  The judge is processing this submission. This result updates
                  automatically.
                </Text>
              </View>
            ) : null}

            {metrics.length ? (
              <View className="flex-row flex-wrap gap-2">
                {metrics.map((metric) => (
                  <View
                    key={metric.label}
                    className="min-w-[46%] flex-1 gap-[3px] rounded-[17px] border-[1px] border-border bg-surface px-3 py-[11px]"
                  >
                    <Text className="text-text font-brand-mono text-[14px]">
                      {metric.value}
                    </Text>
                    <Text className="text-textSecondary font-brand-regular text-[11px]">
                      {metric.label}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}

            {detail.error ? (
              <View className="gap-2 rounded-[19px] border-[1px] border-errorBorder bg-errorBackground p-4">
                <Text className="text-hardText font-brand-medium text-[14px]">
                  Judge message
                </Text>
                {formatExecutionLocation(detail) ? (
                  <Text className="text-textSecondary font-brand-mono text-[11px]">
                    {formatExecutionLocation(detail)}
                  </Text>
                ) : null}
                <Text className="text-hardText font-brand-regular text-[13px] leading-[19px]">
                  {detail.error.message}
                </Text>
              </View>
            ) : null}

            {detail.compileOutput !== null ? (
              <View className="gap-2">
                <Text className="text-text font-brand-regular text-[15px]">
                  Compiler output
                </Text>
                <View className="rounded-[17px] border-[1px] border-border bg-surface p-3">
                  <Text
                    selectable
                    className="text-textSupporting font-brand-mono text-[11px] leading-[17px]"
                  >
                    {detail.compileOutput}
                  </Text>
                </View>
              </View>
            ) : null}

            {detail.kind === "RUN" &&
            (detail.stdout !== null || detail.stderr !== null) ? (
              <View className="gap-3">
                <Text className="text-text font-brand-regular text-[15px]">
                  Run output
                </Text>
                {detail.stdout !== null ? (
                  <View className="gap-2 rounded-[17px] border-[1px] border-border bg-surface p-3">
                    <Text className="text-textSecondary font-brand-medium text-[11px]">
                      Standard output
                    </Text>
                    <Text
                      selectable
                      className="text-textSupporting font-brand-mono text-[11px] leading-[17px]"
                    >
                      {detail.stdout}
                    </Text>
                  </View>
                ) : null}
                {detail.stderr !== null ? (
                  <View className="gap-2 rounded-[17px] border-[1px] border-border bg-surface p-3">
                    <Text className="text-textSecondary font-brand-medium text-[11px]">
                      Standard error
                    </Text>
                    <Text
                      selectable
                      className="text-hardText font-brand-mono text-[11px] leading-[17px]"
                    >
                      {detail.stderr}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}

            <SubmissionCodePane
              submissionId={detail.id}
              language={detail.language}
              sourceCode={detail.sourceCode}
            />
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
