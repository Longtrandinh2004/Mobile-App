import { Text, View, StyleSheet, Button, Pressable, Linking, Platform, FlatList } from "react-native";
import { Link, Stack, useRouter } from "expo-router";
import { Image } from "expo-image";


const spotifyPic = require("@/assets/images/Spotify-logo.webp");

export default function InfoScreen() {
    // const onPress = () => {
    //     Linking.openURL("https://open.spotify.com/intl-vi/");
    // }
    const router = useRouter();
    const onPress = () => {
        if (Platform.OS === "web") {
            // WebView does not run on the web, open spotify.com 
            window.open("https://open.spotify.com/intl-vi/", "_blank");
        } else {
            router.push("/player");
        }
    }

    const features = [
        { id: "1", name: 'Stream Music & Podcasts' },
        { id: "2", name: 'Create Custom Playlists' },
        { id: "3", name: 'Manage Playlists' },
    ];
    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                title: "Spotify",
                headerStyle: {
                    backgroundColor: "#18120C",
                },
                headerTitleStyle: {
                    color: "#EEE0D5",
                    fontFamily: "Roboto",
                    fontWeight: 500,
                },
                headerTintColor: "#EEE0D5",
            }} />
            {/**Spotify Logo */}
            <View>
                <Image
                    source={spotifyPic}
                    contentFit="contain"
                    style={{
                        width: 240,
                        height: 80,
                    }}
                    transition={300}
                />
            </View>
            <View style={styles.listContainer}>
                <Text style={styles.listTitle}>
                    Common Features
                </Text>
                <FlatList
                    data={features}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                        <View style={styles.listItem}>
                            <Text style={styles.bullet}>.</Text>
                            <Text style={styles.itemText}>{item.name}</Text>
                        </View>
                    )}
                />
            </View>
            <View>
                <Pressable style={styles.button} onPress={onPress}>
                    <Text style={styles.insideButtonViewText}>Go to Spotify</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#332D41",
        width: "100 %",
        height: "100 %",
        justifyContent: "center",
        alignItems: "center",
    },
    listContainer: {
        width: 360,
        height: 200,
        backgroundColor: "#FFDCBA",
        borderRadius: 24,
        padding: 20,
        marginBottom: 12,
        marginTop: 12,
    },
    listTitle: {
        fontFamily: "Roboto",
        fontSize: 20,
        fontWeight: 500,
        lineHeight: 20,
        color: "#690005",
        verticalAlign: "middle",
        letterSpacing: 1,
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        gap: 10,
    },
    bullet: {
        fontSize: 18,
        color: "#8B2500",
    },
    itemText: {
        fontFamily: "Roboto",
        fontSize: 18,
        fontWeight: 400,
        lineHeight: 20,
        letterSpacing: 1,
        color: "#690005",
        fontStyle: "normal",
    },
    insideButtonViewText: {
        fontFamily: "Roboto",
        fontWeight: "bold",
        fontSize: 20,
    },
    button: {
        width: 360,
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

});