import { Text, View, StyleSheet, Button } from "react-native";
import { useState } from "react";
import { Color, Link } from "expo-router";
import { Image } from "expo-image";

export default function Index() {
  const [message, setMessage] = useState("");


  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is a Home Screen</Text>
      <Link
        href={"/info_screen"}
        style={styles.text}
      >Go to Info-Screen Page</Link>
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
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  }
});

