import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from "@/components/Card";

export default function RegisterScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
      <View className="flex-1 px-6 pt-6">
        <Card>
          <Text className="text-xl font-semibold text-textPrimary">
            Register QR
          </Text>
          <Text className="mt-2 text-sm text-textSecondary">
            This is a placeholder. QR registration and on-chain anchoring will
            be implemented here.
          </Text>
        </Card>

        <View className="flex-1 items-center justify-center">
          <Text className="text-textSecondary">🛠️ Coming soon</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
