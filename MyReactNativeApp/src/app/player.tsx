import { useEffect, useRef } from "react";
import { ActivityIndicator, BackHandler, Platform, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { WebView, WebViewNavigation } from "react-native-webview";
import { Header } from "@/components/Header";
import { PrimaryButton } from "@/components/PrimaryButton";
import { colors } from "@/theme/colors";
import { fonts, spacing } from "@/theme/spacing";

const DEFAULT_URL = "https://open.spotify.com/intl-vi/";
const TypedWebView = WebView as unknown as React.ComponentType<any>;

// User agent desktop để Spotify hiện web player thay vì ép sang app
const DESKTOP_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export default function PlayerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ url?: string; title?: string }>();
  const webRef = useRef<WebView>(null);
  const canGoBack = useRef(false);

  const rawUrl = typeof params.url === "string" && params.url.startsWith("http")
    ? params.url
    : DEFAULT_URL;
  const title = typeof params.title === "string" && params.title.trim()
    ? params.title
    : "Spotify";
  const isSpotify = rawUrl.includes("spotify.com");

  // Android: nút Back lùi trong web trước, hết lịch sử mới thoát màn hình
  useEffect(() => {
    if (Platform.OS !== "android") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (canGoBack.current) {
        webRef.current?.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, []);

  const onNavChange = (nav: WebViewNavigation) => {
    canGoBack.current = nav.canGoBack;
  };

  if (Platform.OS === "web") {
    return (
      <View style={styles.root}>
        <Header variant="back" title={title} />
        <View style={styles.webFallback}>
          <Text style={styles.webFallbackText}>
            Trên trình duyệt, nền tảng sẽ được mở trong tab mới để phát đầy đủ nội dung.
          </Text>
          <PrimaryButton
            label={`Mở ${title}`}
            icon="open-outline"
            onPress={() => {
              if (typeof window !== "undefined") {
                window.open(rawUrl, "_blank", "noopener,noreferrer");
              }
            }}
          />
          <PrimaryButton
            label="Về trang chủ"
            onPress={() => router.navigate("/")}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Header variant="back" title={title} />
      <TypedWebView
        ref={webRef}
        source={{ uri: rawUrl }}
        userAgent={isSpotify ? DESKTOP_UA : undefined}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        setSupportMultipleWindows={false}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        onNavigationStateChange={onNavChange}
        // Chỉ cho load http/https, chặn spotify://, intent://... để không bị đẩy sang app
        onShouldStartLoadWithRequest={(req: { url: string }) =>
          req.url.startsWith("http")
        }
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicator
            size="large"
            color={isSpotify ? colors.spotify : colors.btn}
            style={styles.loader}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  loader: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
  },
  webFallback: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.md,
    maxWidth: 440,
    width: "100%",
    alignSelf: "center",
  },
  webFallbackText: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
});
