import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0c1325",
          soft: "#2a3553",
          muted: "#5a6580",
          muted2: "#8089a3",
        },
        bg: {
          DEFAULT: "#f7f8fb",
          elev: "#ffffff",
          alt: "#f1f3f8",
        },
        border: {
          DEFAULT: "#e3e7ef",
          strong: "#cbd2e0",
        },
        brand: {
          DEFAULT: "#2c5cff",
          deep: "#1c3fcc",
          teal: "#00c4b8",
          accent: "#ff8a4c",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      boxShadow: {
        sm: "0 1px 2px rgba(12,19,37,0.06), 0 1px 1px rgba(12,19,37,0.04)",
        md: "0 6px 18px rgba(12,19,37,0.08), 0 2px 6px rgba(12,19,37,0.04)",
        lg: "0 18px 48px rgba(12,19,37,0.18)",
      },
      borderRadius: {
        xl: "18px",
        "2xl": "24px",
      },
      backgroundImage: {
        "grad-brand":
          "linear-gradient(135deg, #2c5cff 0%, #00c4b8 100%)",
        "grad-deep":
          "linear-gradient(135deg, #0c1325 0%, #1c2b5c 100%)",
        "grad-soft":
          "linear-gradient(180deg, #f7f8fb 0%, #eef1f8 100%)",
      },
      keyframes: {
        pop: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.985)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        toastIn: {
          "0%": { opacity: "0", transform: "translate(-50%, 20px)" },
          "100%": { opacity: "1", transform: "translate(-50%, 0)" },
        },
      },
      animation: {
        pop: "pop 0.22s ease",
        "toast-in": "toastIn 0.2s ease",
      },
    },
  },
  plugins: [],
};

export default config;
