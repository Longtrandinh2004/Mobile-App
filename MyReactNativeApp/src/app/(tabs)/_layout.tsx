import { Tabs } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#ffd33d",
            }}
        >
            <Tabs.Screen name="index"
                options={{
                    headerTitle: "Hello",
                    // Render an empty fragment to hide the default back button on the left of the header
                    headerLeft: () => <></>,
                }} />
            <Tabs.Screen name="about"
                options={{
                    headerTitle: "About Screen",
                }} />
            <Tabs.Screen name="+not-found" options={{
                headerTitle: "Not found Page",
            }} />
        </Tabs>
    );
}
