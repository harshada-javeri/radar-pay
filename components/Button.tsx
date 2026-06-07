import { Pressable, Text, type PressableProps } from "react-native";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends Omit<PressableProps, "children"> {
  label: string;
  variant?: ButtonVariant;
}

const containerStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary active:bg-primaryDark",
  secondary: "bg-surfaceAlt border border-primary/40 active:bg-surface",
};

const labelStyles: Record<ButtonVariant, string> = {
  primary: "text-white",
  secondary: "text-primary",
};

export function Button({
  label,
  variant = "primary",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={`h-14 rounded-xl items-center justify-center ${
        containerStyles[variant]
      } ${disabled ? "opacity-50" : ""}`}
      {...props}
    >
      <Text className={`text-base font-semibold ${labelStyles[variant]}`}>
        {label}
      </Text>
    </Pressable>
  );
}
