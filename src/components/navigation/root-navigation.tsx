import {
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_700Bold,
} from "@expo-google-fonts/jetbrains-mono";
import {
  QueryClient,
  QueryClientProvider,
  useQueryClient,
} from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { router, Stack, usePathname, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState, type ReactElement } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useSessionRestore } from "@/hooks/auth";
import { Brands } from "@/lib/themes";
import { AuthSessionProvider, useAuthSession } from "@/stores/auth-session";

import { BottomNavigation, PRIMARY_TABS } from "./bottom-navigation";

SplashScreen.preventAutoHideAsync();

const PUBLIC_ROUTES = new Set([
  "",
  "index",
  "onboarding",
  "sign-in",
  "forgot-password",
  "auth",
]);

function AppNavigator(): ReactElement {
  useSessionRestore();
  const { session, status, notice } = useAuthSession();
  const queryClient = useQueryClient();
  const userId = session?.user.userId;
  useEffect(() => {
    if (!userId) return;
    return () => queryClient.removeQueries({ queryKey: ["courses", userId] });
  }, [queryClient, userId]);
  const pathname = usePathname();
  const primaryTab = PRIMARY_TABS.find((tab) => tab.href === pathname);
  const segments = useSegments();
  const currentRoute =
    segments.find((segment) => !segment.startsWith("(")) ?? "";
  const isPublicRoute = PUBLIC_ROUTES.has(currentRoute);
  const isRootRoute = !segments.length;
  const showGate =
    status === "loading" || (status === "signedOut" && !isPublicRoute);

  useEffect(() => {
    if (status === "loading") return;
    if (status === "signedOut" && (!isPublicRoute || (notice && isRootRoute))) {
      router.replace("/sign-in");
      return;
    }
    if (
      status === "signedIn" &&
      (currentRoute === "sign-in" || currentRoute === "onboarding")
    )
      router.replace("/home");
  }, [status, notice, isPublicRoute, isRootRoute, currentRoute]);

  function getTabOptions({ route }: { route: { params?: object } }) {
    const { params } = route;
    if (!params || !("tabFrom" in params) || typeof params.tabFrom !== "string") {
      return { gestureEnabled: false };
    }

    return {
      gestureEnabled: false,
      animation: "none",
    } as const;
  }

  return (
    <View className="flex-1">
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Brands.colors.surface },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)/onboarding" />

        <Stack.Screen name="(auth)/sign-in" />
        <Stack.Screen name="(auth)/forgot-password" />
        <Stack.Screen name="(auth)/auth/callback" />

        <Stack.Protected guard={status === "signedIn"}>
          <Stack.Screen name="home" options={getTabOptions} />
          <Stack.Screen name="(auth)/change-password" />

          <Stack.Screen name="(courses)/courses" options={getTabOptions} />
          <Stack.Screen name="(courses)/course-detail" />
          <Stack.Screen name="(courses)/lesson" />

          <Stack.Screen name="(problems)/problems" />
          <Stack.Screen name="(problems)/problem-detail" />
          <Stack.Screen name="(problems)/submission-result" />

          <Stack.Screen name="(quiz)/quizzes" />
          <Stack.Screen name="(quiz)/quiz-question" />
          <Stack.Screen name="(quiz)/quiz-result" />

          <Stack.Screen name="(ranking)/ranking" options={getTabOptions} />

          <Stack.Screen name="(profile)/profile" options={getTabOptions} />
          <Stack.Screen name="(profile)/profile-edit" />
        </Stack.Protected>

        <Stack.Screen name="(quiz)/rank-up-preview" />
      </Stack>
      {status === "signedIn" && primaryTab ? (
        <BottomNavigation active={primaryTab.label} />
      ) : null}
      {showGate ? (
        <View
          accessibilityLabel="Checking your session"
          className="absolute top-0 right-0 bottom-0 left-0 bg-surface items-center justify-center"
        >
          <ActivityIndicator size="small" color={Brands.colors.primary} />
        </View>
      ) : null}
    </View>
  );
}

export function RootNavigation(): ReactElement | null {
  const [queryClient] = useState(() => new QueryClient());
  const [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView>
      <AuthSessionProvider>
        <StatusBar style="dark" />
        <QueryClientProvider client={queryClient}>
          <AppNavigator />
        </QueryClientProvider>
      </AuthSessionProvider>
    </GestureHandlerRootView>
  );
}
