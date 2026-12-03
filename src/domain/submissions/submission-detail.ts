import type { ProblemDifficulty } from "@/domain/problems";

export type SubmissionKind = "RUN" | "SUBMIT";

export type ProblemSubmissionProgress = "READY" | "JUDGING" | "SOLVED";

export type ProblemSubmissionStatus = {
  state: ProblemSubmissionProgress;
  submissionId: string | null;
};

export type SubmissionStatus =
  | "PENDING"
  | "QUEUED"
  | "RUNNING"
  | "EXECUTED"
  | "ACCEPTED"
  | "WRONG_ANSWER"
  | "COMPILE_ERROR"
  | "RUNTIME_ERROR"
  | "TIME_LIMIT_EXCEEDED"
  | "MEMORY_LIMIT_EXCEEDED"
  | "INTERNAL_ERROR";

export function readProblemDifficulty(
  value: string | string[] | undefined,
): ProblemDifficulty | undefined {
  if (value === "Easy" || value === "Medium" || value === "Hard") return value;
  return undefined;
}

export type SubmissionResultViewProps = {
  submissionId: string | undefined;
  problemDifficulty: ProblemDifficulty | undefined;
};

export type CopyState = "idle" | "copied" | "failed";

export type CopyResult = {
  submissionId: string;
  sourceCode: string;
  state: Exclude<CopyState, "idle">;
};

export type SubmissionStatusPresentation = {
  label: string;
  cardClass: string;
  statusClass: string;
};

export type SubmissionError = {
  line?: number;
  column?: number;
  message: string;
};

type SubmissionDetailBase = {
  id: string;
  kind: SubmissionKind;
  problemId: string | null;
  problemTitle: string | null;
  language: string;
  sourceCodeSize: number;
  status: SubmissionStatus;
  score: number | null;
  passedTests: number | null;
  totalTests: number | null;
  runtimeMs: number | null;
  memoryKb: number | null;
  createdAt: string;
  updatedAt: string;
  sourceCode: string;
  compileOutput: string | null;
  error: SubmissionError | null;
};

export type RunSubmissionDetail = SubmissionDetailBase & {
  kind: "RUN";
  stdout: string | null;
  stderr: string | null;
};

export type SubmitSubmissionDetail = SubmissionDetailBase & {
  kind: "SUBMIT";
};

export type SubmissionDetail =
  | RunSubmissionDetail
  | SubmitSubmissionDetail;

export function isSubmissionPublicId(value: string | undefined): value is string {
  return (
    value !== undefined &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value,
    )
  );
}

export function isSubmissionPending(status: SubmissionStatus): boolean {
  return status === "PENDING" || status === "QUEUED" || status === "RUNNING";
}
