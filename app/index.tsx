import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-6 justify-between py-6">
        {/* Brand / Logo */}
        <View className="items-center mt-12">
          <View className="h-20 w-20 rounded-2xl bg-primary items-center justify-center shadow-lg">
            <Text className="text-3xl font-extrabold text-white">R</Text>
          </View>
          <Text className="mt-6 text-4xl font-extrabold text-textPrimary tracking-tight">
            RadarPay
          </Text>
          <Text className="mt-2 text-base text-textSecondary text-center">
            Secure, verifiable payments powered by QR
          </Text>
        </View>

        {/* Actions */}
        <View className="gap-4">
          <Card>
            <Text className="text-lg font-semibold text-textPrimary">
              Get started
            </Text>
            <Text className="mt-1 text-sm text-textSecondary">
              Register a new payment QR or verify an existing one.
            </Text>

            <View className="mt-6 gap-3">
              <Button
                label="Register QR"
                onPress={() => router.push("/register")}
              />
              <Button
                label="Verify QR"
                variant="secondary"
                onPress={() => router.push("/verify")}
              />
            </View>
          </Card>
        </View>

        {/* Footer */}
        <Text className="text-center text-xs text-muted">
          v1.0.0 · RadarPay
        </Text>
      </View>
    </SafeAreaView>
  );
}
