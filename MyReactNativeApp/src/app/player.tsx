import { useEffect, useRef } from "react";
import { ActivityIndicator, BackHandler, Platform, View } from "react-native";
import { Stack } from "expo-router";
import { WebView, WebViewNavigation } from "react-native-webview";

const SPOTIFY_URL = "https://open.spotify.com/intl-vi/";
const TypedWebView = WebView as unknown as React.ComponentType<any>;

// User agent desktop để Spotify hiện web player thay vì ép sang app
const DESKTOP_UA =
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export default function Player() {
    const webRef = useRef<WebView>(null);
    const canGoBack = useRef(false);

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

    return (
        <View style={{ flex: 1, backgroundColor: "#000" }}>
            <Stack.Screen
                options={{
                    title: "Spotify",
                    headerStyle: { backgroundColor: "#18120C" },
                    headerTintColor: "#EEE0D5",
                }}
            />
            <TypedWebView
                ref={webRef}
                source={{ uri: SPOTIFY_URL }}
                userAgent={DESKTOP_UA}
                javaScriptEnabled
                domStorageEnabled
                sharedCookiesEnabled
                thirdPartyCookiesEnabled
                setSupportMultipleWindows={false}
                allowsInlineMediaPlayback
                mediaPlaybackRequiresUserAction={false}
                onNavigationStateChange={onNavChange}
                // Chỉ cho load http/https, chặn spotify://, intent://... để không bị đẩy sang app
                onShouldStartLoadWithRequest={(req: { url: string }) => req.url.startsWith("http")}
                startInLoadingState
                renderLoading={() => (
                    <ActivityIndicator
                        size="large"
                        color="#1DB954"
                        style={{ position: "absolute", top: "50%", left: 0, right: 0 }}
                    />
                )}
            />
        </View>
    );
}