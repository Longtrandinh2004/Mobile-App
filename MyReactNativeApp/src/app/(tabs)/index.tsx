import { Text, View, StyleSheet, Button } from "react-native";
import { useState } from "react";
import { Color, Link } from "expo-router";

export default function Index() {
  const [message, setMessage] = useState("");


  return (
    <View style={styles.container}>
      {/* <Text>Edit src/app/index.tsx to edit this screen.</Text>*/}
      <Text style={styles.text}>Home Screen</Text>
      {/* Button trong react native ko thể nhập nội dung trực tiếp như html 
      Phải thông qua title
      */}
      <Button title="Click button"
        onPress={() => {
          console.log("Hello World");
          setMessage("Button has been clicked");
        }}
      ></Button>
      <Text style={styles.text}>{message}</Text>
      {/** 
      <Link href={"/about"} style={styles.button}>
        Go to about page
      </Link>
      */ }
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

