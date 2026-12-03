import * as Clipboard from "expo-clipboard";
import { SymbolView } from "expo-symbols";
import type { ReactElement } from "react";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import CodeHighlighter from "react-native-code-highlighter";

import { CodeHighlighterFallback } from "@/components/problems/code-highlighter-fallback";
import type { CopyResult, CopyState } from "@/domain/submissions";
import { Brands } from "@/lib/themes";
import {
  codeHighlighterStyle,
  highlightedLanguages,
} from "./constants";

type SubmissionCodePaneProps = {
  submissionId: string;
  language: string;
  sourceCode: string;
};

export function SubmissionCodePane({
  submissionId,
  language,
  sourceCode,
}: SubmissionCodePaneProps): ReactElement {
  const [copyResult, setCopyResult] = useState<CopyResult>();
  const copyState: CopyState =
    copyResult?.submissionId === submissionId &&
    copyResult.sourceCode === sourceCode
      ? copyResult.state
      : "idle";
  const languageKey = language.toLowerCase();
  const plainCode = (
    <ScrollView
      horizontal
      style={{ backgroundColor: Brands.colors.darkGreen }}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        backgroundColor: Brands.colors.darkGreen,
        paddingHorizontal: 14,
        paddingVertical: 14,
      }}
    >
      <Text
        selectable
        className="text-codeText font-brand-mono text-[12px] leading-[19px]"
      >
        {sourceCode}
      </Text>
    </ScrollView>
  );

  const copySourceCode = async (): Promise<void> => {
    try {
      await Clipboard.setStringAsync(sourceCode);
      setCopyResult({ submissionId, sourceCode, state: "copied" });
    } catch {
      setCopyResult({ submissionId, sourceCode, state: "failed" });
    }
  };

  return (
    <>
      <View className="mt-[2px] flex-row items-center justify-between">
        <View className="gap-[2px]">
          <Text className="text-text font-brand-regular text-[16px]">
            Your code
          </Text>
          <Text className="text-textSecondary font-brand-mono text-[10px]">
            {language}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Copy source code"
          onPress={() => void copySourceCode()}
          className="min-h-11 flex-row items-center justify-center gap-[6px] rounded-[14px] border-[1px] border-fieldBorder bg-surface px-3"
        >
          <SymbolView
            name={{
              ios: "doc.on.doc",
              android: "content_copy",
              web: "content_copy",
            }}
            size={15}
            tintColor={Brands.colors.primary}
          />
          <Text
            accessibilityLiveRegion="polite"
            className="text-primary font-brand-medium text-[12px]"
          >
            {copyState === "copied"
              ? "Copied"
              : copyState === "failed"
                ? "Copy failed"
                : "Copy code"}
          </Text>
        </Pressable>
      </View>

      <View className="overflow-hidden rounded-[20px] border-[1px] border-[#36584E] bg-darkGreen">
        {highlightedLanguages.has(languageKey) ? (
          <CodeHighlighterFallback key={submissionId} fallback={plainCode}>
            <CodeHighlighter
              language={languageKey}
              hljsStyle={codeHighlighterStyle}
              textStyle={{
                fontFamily: Brands.fonts.mono,
                fontSize: 12,
                lineHeight: 19,
              }}
              scrollViewProps={{
                style: { backgroundColor: Brands.colors.darkGreen },
                showsHorizontalScrollIndicator: false,
                contentContainerStyle: {
                  backgroundColor: Brands.colors.darkGreen,
                  minWidth: "100%",
                  paddingHorizontal: 14,
                  paddingVertical: 14,
                },
              }}
            >
              {sourceCode}
            </CodeHighlighter>
          </CodeHighlighterFallback>
        ) : (
          plainCode
        )}
      </View>
    </>
  );
}
