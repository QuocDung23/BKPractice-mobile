import type { ProblemDifficulty } from "@/domain/problems";
import type {
  SubmissionDetail,
  SubmissionStatus,
  SubmissionStatusPresentation,
} from "@/domain/submissions";
import { isSubmissionPending } from "@/domain/submissions";
import { Brands } from "@/lib/themes";
import type { ReactStyle } from "react-native-code-highlighter";

export const statusPresentation: Record<
  SubmissionStatus,
  SubmissionStatusPresentation
> = {
  PENDING: {
    label: "Waiting for judge",
    cardClass: "bg-learn",
    statusClass: "text-infoTitle",
  },
  QUEUED: {
    label: "Queued",
    cardClass: "bg-learn",
    statusClass: "text-infoTitle",
  },
  RUNNING: {
    label: "Running",
    cardClass: "bg-learn",
    statusClass: "text-infoTitle",
  },
  EXECUTED: {
    label: "Run completed",
    cardClass: "bg-learn",
    statusClass: "text-infoTitle",
  },
  ACCEPTED: {
    label: "Accepted",
    cardClass: "bg-successBackground",
    statusClass: "text-success",
  },
  WRONG_ANSWER: {
    label: "Wrong answer",
    cardClass: "bg-hardBackground",
    statusClass: "text-hardText",
  },
  COMPILE_ERROR: {
    label: "Compile error",
    cardClass: "bg-hardBackground",
    statusClass: "text-hardText",
  },
  RUNTIME_ERROR: {
    label: "Runtime error",
    cardClass: "bg-hardBackground",
    statusClass: "text-hardText",
  },
  TIME_LIMIT_EXCEEDED: {
    label: "Time limit exceeded",
    cardClass: "bg-hardBackground",
    statusClass: "text-hardText",
  },
  MEMORY_LIMIT_EXCEEDED: {
    label: "Memory limit exceeded",
    cardClass: "bg-hardBackground",
    statusClass: "text-hardText",
  },
  INTERNAL_ERROR: {
    label: "System error",
    cardClass: "bg-warningBackground",
    statusClass: "text-warningText",
  },
};

export const codeHighlighterStyle: ReactStyle = {
  hljs: { color: "#E6EDF3", backgroundColor: Brands.colors.darkGreen },
  "hljs-comment": { color: "#A0B4AA", fontStyle: "italic" },
  "hljs-quote": { color: "#A0B4AA", fontStyle: "italic" },
  "hljs-keyword": { color: "#D2A8FF", fontWeight: "bold" },
  "hljs-selector-tag": { color: "#D2A8FF" },
  "hljs-literal": { color: "#FF9B72" },
  "hljs-number": { color: "#FF9B72" },
  "hljs-string": { color: "#A5D6A7" },
  "hljs-title": { color: "#91BFFF" },
  "hljs-type": { color: "#FFD580" },
  "hljs-built_in": { color: "#91BFFF" },
  "hljs-attr": { color: "#80CBC4" },
  "hljs-meta": { color: "#FF8E9E" },
};

export const highlightedLanguages = new Set(["c", "cpp", "java", "python"]);

export function formatCreatedAt(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatExecutionLocation(detail: SubmissionDetail): string | null {
  if (!detail.error) return null;
  const location = [
    detail.error.line === undefined ? null : `line ${detail.error.line}`,
    detail.error.column === undefined ? null : `column ${detail.error.column}`,
  ].filter((part): part is string => part !== null);
  return location.length ? location.join(" · ") : null;
}

export function calculateProblemXp(
  detail: SubmissionDetail,
  problemDifficulty: ProblemDifficulty | undefined,
): number | null {
  if (detail.kind !== "SUBMIT" || isSubmissionPending(detail.status)) return null;
  if (detail.status !== "ACCEPTED") return 0;

  switch (problemDifficulty) {
    case "Easy":
      return 10;
    case "Medium":
      return 20;
    case "Hard":
      return 30;
    default:
      return null;
  }
}

export function formatTimeLimit(timeLimitMs: number): string {
  return timeLimitMs % 1000 === 0
    ? `${timeLimitMs / 1000}s`
    : `${timeLimitMs}ms`;
}
