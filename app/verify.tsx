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

type VerifyOutcome =
  | { status: "verified"; record: QRRecord }
  | { status: "fraud" };

export default function VerifyScreen() {
  const verifyQR = useAppStore((s) => s.verifyQR);

  const [qrContent, setQrContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<VerifyOutcome | null>(null);

  const handleVerify = async () => {
    const content = qrContent.trim();

    // 1. Validate non-empty input.
    if (!content) {
      setError("Please paste or enter the QR content to verify.");
      return;
    }

    setError(null);
    setOutcome(null);
    setLoading(true);

    try {
      // Yield a tick so the loading state can paint before hashing.
      await new Promise((resolve) => setTimeout(resolve, 350));

      // 2. Generate the deterministic fingerprint.
      const hash = generateQRHash(content);

      // 3. Look it up in the local registry.
      const record = verifyQR(hash);

      setOutcome(record ? { status: "verified", record } : { status: "fraud" });
    } catch {
      setError("Something went wrong while verifying. Please try again.");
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
              Verify QR
            </Text>
            <Text className="mt-1 text-sm text-textSecondary">
              Confirm a payment QR is registered before you pay.
            </Text>
          </View>

          <Card>
            <View className="gap-4">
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
                label={loading ? "Verifying…" : "Verify QR"}
                onPress={handleVerify}
                disabled={loading}
              />
            </View>
          </Card>

          {/* Verified card */}
          {outcome?.status === "verified" ? (
            <Card className="border-success/40 bg-success/5">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 rounded-full bg-success items-center justify-center">
                  <Text className="text-xs font-bold text-background">✓</Text>
                </View>
                <Text className="text-base font-extrabold text-success tracking-wide">
                  VERIFIED
                </Text>
              </View>

              <View className="mt-4 gap-3">
                <Field
                  label="Merchant Name"
                  value={outcome.record.merchantName}
                />
                <Field
                  label="Registration Date"
                  value={new Date(outcome.record.createdAt).toLocaleString()}
                />
                <Field
                  label="Fingerprint"
                  value={`${outcome.record.hash.slice(0, 12)}...`}
                  mono
                />
              </View>
            </Card>
          ) : null}

          {/* Potential fraud card */}
          {outcome?.status === "fraud" ? (
            <Card className="border-red-500/40 bg-red-500/10">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 rounded-full bg-red-500 items-center justify-center">
                  <Text className="text-xs font-bold text-white">✕</Text>
                </View>
                <Text className="text-base font-extrabold text-red-400 tracking-wide">
                  POTENTIAL FRAUD
                </Text>
              </View>

              <View className="mt-4 gap-2">
                <Text className="text-sm text-textPrimary">
                  This QR is not registered.
                </Text>
                <Text className="text-sm text-textSecondary">
                  Payment destination cannot be verified.
                </Text>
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
