import { Color, Tabs } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#ffd33d",
                headerStyle: {
                    backgroundColor: "#25292e",
                },
                headerShadowVisible: false,
                headerTintColor: "#fff",
                tabBarStyle: {
                    backgroundColor: "#25292e",
                },
            }}
        >
            <Tabs.Screen name="index"
                options={{
                    headerTitle: "Main Screen",
                    // Render an empty fragment to hide the default back button on the left of the header
                    // headerLeft: () => <></>,
                    // tabBarIcon: ({ focused, color }) => <Ionicons name="home" size={30} />
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "home-sharp" : "home-outline"}
                            color={typeof color === "string" ? color : undefined}
                            size={30}
                        />
                    ),
                    // name có thể thay đổi tùy ý người dùng để có icon tối ưu 
                }} />
            <Tabs.Screen name="about"
                options={{
                    headerTitle: "About Screen",
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "tablet-landscape-sharp" : "tablet-landscape-outline"}
                            color={typeof color === 'string' ? color : undefined}
                            size={24}
                        ></Ionicons>
                    ),
                }} />
        </Tabs>
    );
}
