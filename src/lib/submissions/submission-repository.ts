import { AuthFailure } from "@/domain/auth";
import type {
  ProblemSubmissionProgress,
  ProblemSubmissionStatus,
  SubmissionDetail,
  SubmissionError,
  SubmissionKind,
  SubmissionStatus,
} from "@/domain/submissions";
import { isSubmissionPublicId } from "@/domain/submissions";
import {
  fetchLearning,
  readCount,
  readObject,
  readText,
} from "@/lib/learning";

const submissionStatuses = new Set<string>([
  "PENDING",
  "QUEUED",
  "RUNNING",
  "EXECUTED",
  "ACCEPTED",
  "WRONG_ANSWER",
  "COMPILE_ERROR",
  "RUNTIME_ERROR",
  "TIME_LIMIT_EXCEEDED",
  "MEMORY_LIMIT_EXCEEDED",
  "INTERNAL_ERROR",
]);

function isSubmissionStatus(value: string): value is SubmissionStatus {
  return submissionStatuses.has(value);
}

function readUuid(value: unknown): string {
  const id = readText(value);
  if (!isSubmissionPublicId(id)) throw new Error("Expected a submission UUID v4");
  return id;
}

function readDate(value: unknown): string {
  const date = readText(value);
  if (!Number.isFinite(Date.parse(date))) throw new Error("Expected a submission date");
  return date;
}

function readNullableText(value: unknown): string | null {
  return value === null ? null : readText(value);
}

function readNullableCount(value: unknown): number | null {
  return value === null ? null : readCount(value);
}

function readNullableNumber(value: unknown): number | null {
  if (value === null) return null;
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error("Expected a finite number");
  }
  return value;
}

function readSubmissionStatus(value: unknown): SubmissionStatus {
  if (typeof value !== "string" || !isSubmissionStatus(value)) {
    throw new Error("Expected a submission status");
  }
  return value;
}

function readSubmissionError(value: unknown): SubmissionError | null {
  if (value === null) return null;
  const error = readObject(value);
  const line = error.line === undefined ? undefined : readCount(error.line);
  const column = error.column === undefined ? undefined : readCount(error.column);
  return {
    ...(line === undefined ? {} : { line }),
    ...(column === undefined ? {} : { column }),
    message: readText(error.message),
  };
}

function readSubmissionDetail(value: unknown): SubmissionDetail {
  const detail = readObject(value);
  if (detail.kind !== "RUN" && detail.kind !== "SUBMIT") {
    throw new Error("Expected a submission kind");
  }
  const kind: SubmissionKind = detail.kind;
  const base = {
    id: readUuid(detail.id),
    kind,
    problemId: readNullableText(detail.problemId),
    problemTitle: readNullableText(detail.problemTitle),
    language: readText(detail.language),
    sourceCodeSize: readCount(detail.sourceCodeSize),
    status: readSubmissionStatus(detail.status),
    score: readNullableNumber(detail.score),
    passedTests: readNullableCount(detail.passedTests),
    totalTests: readNullableCount(detail.totalTests),
    runtimeMs: readNullableCount(detail.runtimeMs),
    memoryKb: readNullableCount(detail.memoryKb),
    createdAt: readDate(detail.createdAt),
    updatedAt: readDate(detail.updatedAt),
    sourceCode: readText(detail.sourceCode),
    compileOutput: readNullableText(detail.compileOutput),
    error: readSubmissionError(detail.error),
  };

  if (kind === "RUN") {
    return {
      ...base,
      kind,
      stdout: detail.stdout === undefined ? null : readNullableText(detail.stdout),
      stderr: detail.stderr === undefined ? null : readNullableText(detail.stderr),
    };
  }

  return { ...base, kind };
}

async function getDetail(
  accessToken: string,
  submissionId: string,
): Promise<SubmissionDetail> {
  if (!isSubmissionPublicId(submissionId)) {
    throw new AuthFailure("invalid_request", "That submission is unavailable.", 400);
  }
  return fetchLearning(
    accessToken,
    { path: `/api/submissions/${encodeURIComponent(submissionId)}` },
    readSubmissionDetail,
  );
}

function readProblemSubmissionStatus(value: unknown): ProblemSubmissionStatus {
  const status = readObject(value);
  const progress: ProblemSubmissionProgress =
    status.state === "READY" ||
    status.state === "JUDGING" ||
    status.state === "SOLVED"
      ? status.state
      : (() => {
          throw new Error("Expected problem submission progress");
        })();
  const submissionId =
    status.submissionId === null ? null : readUuid(status.submissionId);
  if ((progress === "JUDGING" || progress === "SOLVED") && !submissionId) {
    throw new Error("Expected an ID for an active or solved submission");
  }
  return { state: progress, submissionId };
}

async function getProblemStatus(
  accessToken: string,
  problemId: string,
): Promise<ProblemSubmissionStatus> {
  return fetchLearning(
    accessToken,
    {
      path: `/api/submissions/problems/${encodeURIComponent(problemId)}/status`,
    },
    readProblemSubmissionStatus,
  );
}

export const submissionRepository = { getDetail, getProblemStatus };
