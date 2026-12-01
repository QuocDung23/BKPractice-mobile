import { router } from "expo-router";
import type { ReactElement } from "react";

import { RankUpCelebration } from "./rank-up-celebration";

export function RankUpPreviewView(): ReactElement {
  return (
    <RankUpCelebration
      rank={1}
      xpAwarded={10}
      forceMotionForPreview
      onClose={() => router.replace("/ranking")}
    />
  );
}
