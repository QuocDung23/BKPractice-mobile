import { Redirect } from "expo-router";
import type { ReactElement } from "react";

import { RankUpPreviewView } from "@/components/quiz";

export default function RankUpPreviewRoute(): ReactElement {
  if (!__DEV__) return <Redirect href="/ranking" />;
  return <RankUpPreviewView />;
}
