import { useLocalSearchParams } from "expo-router";
import type { ReactElement } from "react";

import { SubmissionResultView } from "@/components/problems";
import { readProblemDifficulty } from "@/domain/submissions";

export default function SubmissionResultRoute(): ReactElement {
  const { submissionId, problemDifficulty } = useLocalSearchParams<{
    submissionId?: string | string[];
    problemDifficulty?: string | string[];
  }>();
  return (
    <SubmissionResultView
      submissionId={typeof submissionId === "string" ? submissionId : undefined}
      problemDifficulty={readProblemDifficulty(problemDifficulty)}
    />
  );
}
