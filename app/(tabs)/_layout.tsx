import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useWindowDimensions } from "react-native";

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let name: React.ComponentProps<typeof Ionicons>["name"] = "home";

          if (route.name === "index") {
            name = "home";
          } else if (route.name === "search") {
            name = "search";
          } else if (route.name === "profile") {
            name = "person";
          }

          return <Ionicons name={name} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          height: width > 420 ? 70 : 60,
          paddingTop: 6,
        },
      })}
    />
  );
}
