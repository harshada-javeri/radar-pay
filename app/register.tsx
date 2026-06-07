import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { generateQRHash } from "@/lib/hash";
import { useAppStore, type QRRecord } from "@/store/useAppStore";

interface RegisteredResult {
  merchantName: string;
  hash: string;
}

export default function RegisterScreen() {
  const registerQR = useAppStore((s) => s.registerQR);
  const verifyQR = useAppStore((s) => s.verifyQR);

  const [merchantName, setMerchantName] = useState("");
  const [qrContent, setQrContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RegisteredResult | null>(null);
  const [existing, setExisting] = useState<QRRecord | null>(null);

  const handleRegister = async () => {
    const name = merchantName.trim();
    const content = qrContent.trim();

    // 1. Validate inputs are non-empty.
    if (!name || !content) {
      setError("Please fill in both the merchant name and QR content.");
      return;
    }

    setError(null);
    setResult(null);
    setExisting(null);
    setLoading(true);

    try {
      // Yield a tick so the loading state can paint before hashing.
      await new Promise((resolve) => setTimeout(resolve, 350));

      // 2. Generate the deterministic fingerprint.
      const hash = generateQRHash(content);

      // 3. Bail out early if this QR is already registered.
      const alreadyRegistered = verifyQR(hash);
      if (alreadyRegistered) {
        setExisting(alreadyRegistered);
        return;
      }

      // 4. Persist it in the local registry.
      registerQR(hash, name);

      // 5. Show the success card and clear the form.
      setResult({ merchantName: name, hash });
      setMerchantName("");
      setQrContent("");
    } catch {
      setError("Something went wrong while registering. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-6 pt-6 pb-10 gap-5"
          keyboardShouldPersistTaps="handled"
        >
          <View>
            <Text className="text-2xl font-extrabold text-textPrimary tracking-tight">
              Register QR
            </Text>
            <Text className="mt-1 text-sm text-textSecondary">
              Create a verifiable fingerprint for a merchant's payment QR.
            </Text>
          </View>

          <Card>
            <View className="gap-4">
              {/* Merchant Name */}
              <View>
                <Text className="mb-2 text-sm font-medium text-textSecondary">
                  Merchant Name
                </Text>
                <TextInput
                  value={merchantName}
                  onChangeText={setMerchantName}
                  placeholder="e.g. Alice's Coffee"
                  placeholderTextColor="#64748B"
                  editable={!loading}
                  className="h-14 rounded-xl bg-surfaceAlt px-4 text-base text-textPrimary border border-white/5"
                />
              </View>

              {/* QR Content */}
              <View>
                <Text className="mb-2 text-sm font-medium text-textSecondary">
                  QR Content
                </Text>
                <TextInput
                  value={qrContent}
                  onChangeText={setQrContent}
                  placeholder="radarpay://pay?merchant=..."
                  placeholderTextColor="#64748B"
                  editable={!loading}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  autoCapitalize="none"
                  autoCorrect={false}
                  className="min-h-[88px] rounded-xl bg-surfaceAlt px-4 py-3 text-base text-textPrimary border border-white/5"
                />
              </View>

              {/* Error state */}
              {error ? (
                <View className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3">
                  <Text className="text-sm text-red-400">{error}</Text>
                </View>
              ) : null}

              {/* Submit */}
              <Button
                label={loading ? "Registering…" : "Register QR"}
                onPress={handleRegister}
                disabled={loading}
              />
            </View>
          </Card>

          {/* Success card */}
          {result ? (
            <Card className="border-success/30 bg-success/5">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 rounded-full bg-success items-center justify-center">
                  <Text className="text-xs font-bold text-background">✓</Text>
                </View>
                <Text className="text-base font-semibold text-textPrimary">
                  QR Registered
                </Text>
              </View>

              <View className="mt-4 gap-3">
                <Field label="Merchant Name" value={result.merchantName} />
                <Field
                  label="Fingerprint"
                  value={`${result.hash.slice(0, 12)}...`}
                  mono
                />
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-textSecondary">Status</Text>
                  <View className="rounded-full bg-success/15 px-3 py-1">
                    <Text className="text-xs font-semibold text-success">
                      Registered
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          ) : null}

          {/* Already-registered warning card */}
          {existing ? (
            <Card className="border-amber-500/40 bg-amber-500/5">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 rounded-full bg-amber-500 items-center justify-center">
                  <Text className="text-xs font-bold text-background">!</Text>
                </View>
                <Text className="text-base font-semibold text-textPrimary">
                  Already Registered
                </Text>
              </View>

              <View className="mt-4 gap-3">
                <Field label="Merchant Name" value={existing.merchantName} />
                <Field
                  label="Fingerprint"
                  value={`${existing.hash.slice(0, 12)}...`}
                  mono
                />
                <Field
                  label="Existing registration"
                  value={new Date(existing.createdAt).toLocaleString()}
                />
              </View>
            </Card>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-sm text-textSecondary">{label}</Text>
      <Text
        className={`text-sm font-medium text-textPrimary ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </Text>
    </View>
  );
}
