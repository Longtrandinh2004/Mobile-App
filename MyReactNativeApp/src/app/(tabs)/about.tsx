import { Text, View, StyleSheet, Button } from "react-native";
import { useState } from "react";
import { Color } from "expo-router";

export default function AboutScreen() {

    return (
        <View style={styles.container}>
            {/* <Text>Edit src/app/index.tsx to edit this screen.</Text>*/}
            <Text style={styles.text}>About Screen</Text>
        </View>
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
    }
});

