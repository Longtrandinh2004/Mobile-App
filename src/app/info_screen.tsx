import { Text, View, StyleSheet, Button, Pressable, Linking, Platform, ScrollView } from "react-native";
import { Link, Stack, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const spotifyPic = require("@/assets/images/Spotify-logo.webp");

export default function InfoScreen() {
    // const onPress = () => {
    //     Linking.openURL("https://open.spotify.com/intl-vi/");
    // }
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const onPress = () => {
        if (Platform.OS === "web") {
            // WebView does not run on the web, open spotify.com 
            window.open("https://open.spotify.com/intl-vi/", "_blank");
        } else {
            router.push("/player");
        }
    }

    // Tạo dữ liệu cho 2 danh sách 
    const steps = [
        { id: "1", title: "Touch \"Listen on Spotify Website\"", description: 'Web page will open in new tab' },
        { id: "2", title: 'Create Custom Playlists', description: 'Free Account or Premium can access' },
        { id: "3", title: 'Choose a song, playlist, or podcast and press play.', description: '' },
    ];

    const links = [
        { id: "1", title: "Find a song or podcast", icon: "search-outline" },
        { id: "2", title: "Your's playlist", icon: "list-outline" },
        { id: "3", title: "Podcast", icon: "mic-outline" },
    ];
    return (
        <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
                styles.container,
                { paddingBottom: Math.max(32, insets.bottom + 16) },
            ]}
        >
            <Stack.Screen options={{
                title: "Spotify",
                headerStyle: {
                    backgroundColor: "#18120C",
                },
                headerTitleStyle: {
                    color: "#F6EFE6",
                    fontFamily: "Roboto",
                    fontWeight: 500,
                },
                headerTintColor: "#EEE0D5",
            }} />
            {/**Spotify Logo */}
            <View style={styles.headerContainer}>
                <Image
                    source={spotifyPic}
                    contentFit="contain"
                    style={{
                        width: "100%",
                        maxWidth: 240,
                        aspectRatio: 3,
                        alignSelf: "center",
                        marginBottom: 12,
                    }}
                    transition={300}
                />
                <Text style={styles.spotifyDescription}>Listen to music and podcasts directly in your browser, no app required.</Text>
            </View>
            <View style={styles.listContainer}>
                <Text style={styles.listTitle}>
                    How can we listen
                </Text>
                {steps.map((item) => (
                    <View key={item.id} style={styles.stepItem}>
                        {/* Number Cycles */}
                        <View style={styles.numberCircle}>
                            <Text style={styles.numberText}>
                                {item.id}
                            </Text>
                        </View>
                        {/* Step Content */}
                        <View style={styles.stepContent}>
                            <Text style={styles.stepTitle}>
                                {item.title}
                            </Text>
                            {item.description !== "" && (
                                <Text style={styles.stepDescription}>
                                    {item.description}
                                </Text>
                            )}
                        </View>
                    </View>
                ))}
            </View>
            {/* Quick Link */}
            <View style={styles.quickContainer}>
                <Text style={styles.quickTitle}>
                    Go straight to
                </Text>
                {links.map((item) => (
                    <View key={item.id} style={styles.quickItem}>
                        <Ionicons
                            name={item.icon as any}
                            size={25}
                            color={"rgba(246,239,230,.16)"}
                        />

                        <Text style={styles.quickText}>
                            {item.title}
                        </Text>
                    </View>
                ))}
            </View>
            <Pressable style={styles.button} onPress={onPress}>
                <Text style={styles.insideButtonViewText}>Go to Spotify</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
        backgroundColor: "#332E41",
    },
    container: {
        flexGrow: 1,
        backgroundColor: "#332E41",
        alignItems: "center",
        padding: 16,
        paddingBottom: 32,
    },
    headerContainer: {
        width: "100%",
        maxWidth: 360,
        alignItems: "center",
    },
    spotifyDescription: {
        fontFamily: "Roboto",
        fontSize: 18,
        fontWeight: "400",
        color: "#C4BBD3",
        textAlign: "center",
        lineHeight: 32,
        paddingHorizontal: 12,
    },
    listContainer: {
        width: "100%",
        maxWidth: 360,
        backgroundColor: "#FFDCBA",
        borderRadius: 24,
        padding: 20,
        marginBottom: 12,
        marginTop: 12,
    },
    listTitle: {
        fontFamily: "Roboto",
        fontSize: 20,
        fontWeight: "900",
        lineHeight: 26,
        verticalAlign: "middle",
        letterSpacing: 1,
        color: "#7A0C0C",
        marginBottom: 12,
    },
    // Thuộc tính của steps 
    stepItem: {
        flexDirection: 'row',
        alignItems: "flex-start",
        gap: 16,
    },
    numberCircle: {
        width: 30,
        height: 30,
        borderRadius: 20,
        backgroundColor: "#7A0C0C",
        justifyContent: "center",
        alignItems: "center",
    },
    numberText: {
        fontFamily: "Roboto",
        fontSize: 20,
        fontWeight: "bold",
        color: "#FFFFFF",
    },
    // Thuộc tính của step content
    stepContent: {
        flex: 1,
        justifyContent: "center",
    },
    stepTitle: {
        fontFamily: "Roboto",
        fontSize: 18,
        fontWeight: "500",
        color: "#690005",
        lineHeight: 30,
    },
    stepDescription: {
        fontFamily: "Roboto",
        fontSize: 16,
        fontWeight: "400",
        color: "#7A0C0C",
        lineHeight: 22,
        marginTop: 2,
    },
    // Quick links
    quickContainer: {
        width: "100%",
        maxWidth: 360,
        marginTop: 16,
    },
    quickTitle: {
        fontFamily: "Roboto",
        fontSize: 20,
        fontWeight: "bold",
        color: "#C4BBD3",
        marginBottom: 10,
    },
    quickItem: {
        flexDirection: "row",
        alignItems: "center",
        height: 73,
        borderTopWidth: 1,
        borderBlockColor: "#C4BBD3",
        paddingHorizontal: 4,
        gap: 20,
    },
    quickText: {
        fontFamily: "Roboto",
        fontSize: 18,
        fontWeight: "500",
        color: "#F6EFE6",
        flexShrink: 1,
    },
    button: {
        width: "100%",
        maxWidth: 360,
        height: 70,
        backgroundColor: "#FABA72",
        marginTop: 8,
        padding: 20,
        gap: 10,
        borderRadius: 999,
        transitionDuration: 300,
        justifyContent: "center",
        alignItems: "center",
    },
    insideButtonViewText: {
        fontFamily: "Roboto",
        fontWeight: "bold",
        fontSize: 20,
    },
});