import { View, type ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      className={`rounded-2xl bg-surface border border-white/5 p-5 ${
        className ?? ""
      }`}
      {...props}
    >
      {children}
    </View>
  );
}
