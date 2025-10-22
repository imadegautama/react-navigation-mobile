import { Redirect } from "expo-router";

export default function Index() {
  // Use declarative redirect to avoid attempting navigation before root mounts
  return <Redirect href="/(tabs)" />;
}
