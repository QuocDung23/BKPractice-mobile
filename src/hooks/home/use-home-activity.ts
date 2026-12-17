import { useFocusEffect } from "expo-router";
import { useCallback, useRef } from "react";
import { AppState } from "react-native";

import type { HomeActivity } from "@/domain/home";
import type { LearningRequestResult } from "@/domain/learning";
import { useLearningRequest } from "@/hooks/learning";
import { homeActivityRepository } from "@/domain/home";
import { useAuthSession } from "@/stores/auth-session";

export function useHomeActivity(): LearningRequestResult<HomeActivity> {
  const { session } = useAuthSession();
  const request = useLearningRequest(
    session?.tokens.accessToken,
    homeActivityRepository.get,
    { keepDataOnRefresh: true },
  );
  const focusedBefore = useRef(false);
  const { retry } = request;

  useFocusEffect(useCallback(() => {
    if (focusedBefore.current) retry();
    focusedBefore.current = true;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = (): void => {
      const now = Date.now();
      const next = (Math.floor((now + 7 * 3600000) / 86400000) + 1) * 86400000 - 7 * 3600000;
      timer = setTimeout(() => { retry(); schedule(); }, next - now + 1000);
    };
    schedule();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") { clearTimeout(timer); retry(); schedule(); }
    });
    return () => { clearTimeout(timer); subscription.remove(); };
  }, [retry]));
  return request;
}
