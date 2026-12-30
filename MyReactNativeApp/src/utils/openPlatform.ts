import { Platform } from "react-native";
import { useRouter } from "expo-router";

type AppRouter = ReturnType<typeof useRouter>;

/**
 * Mở website trên trình duyệt mới (web) hoặc mở qua màn WebView /player (native).
 */
export function openExternalUrl(
  router: AppRouter,
  url: string,
  title: string
): void {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    return;
  }

  router.push({
    pathname: "/player",
    params: { url, title },
  });
}
