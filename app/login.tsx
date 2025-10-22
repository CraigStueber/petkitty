import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 16 }}>Login Page</Text>
      <Button title="Back to Home" onPress={() => router.back()} />
    </View>
  );
}
