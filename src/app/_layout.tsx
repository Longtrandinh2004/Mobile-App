import { Stack } from "expo-router";
import { LogBox } from "react-native";
import { StatusBar } from "expo-status-bar";

LogBox.ignoreAllLogs(true); // Tắt toàn bộ cảnh báo khi chạy ở chế độ dev

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="(tabs)"
          options={{
            //headerTitle: "Hello",
            // Render an empty fragment to hide the default back button on the left of the header
            //headerLeft: () => <></>, 
            headerShown: false,
          }} />
        {/* Không điều headerFile cho phần not found page vì nó 
        sẽ đè đi phần title đã thiết lập trước đó trong not found page*/}
      </Stack>
    </>
  );
}
