/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Fintech palette
        background: "#0B1120",
        surface: "#111A2E",
        surfaceAlt: "#16203A",
        primary: "#3B82F6",
        primaryDark: "#2563EB",
        accent: "#22D3EE",
        success: "#34D399",
        muted: "#64748B",
        textPrimary: "#F8FAFC",
        textSecondary: "#94A3B8",
      },
      borderRadius: {
        xl: "16px",
        "2xl": "24px",
      },
    },
  },
  plugins: [],
};
