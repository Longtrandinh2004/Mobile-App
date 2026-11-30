import { Text, View, StyleSheet, Button } from "react-native";
import { useState } from "react";
import { Color, Link, Stack } from "expo-router";

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{ title: "Opps! Page not found" }} />
            <View style={styles.container}>
                <Link href={"/(tabs)"} style={styles.button}>
                    Go back to Home Page Screen
                </Link>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25292E",
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        color: "blue",
    },
    button: {
        textDecorationLine: "underline",
        color: "white",
        fontSize: 20,
    }
});

