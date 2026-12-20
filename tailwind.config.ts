import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4efe6",
        ink: "#1c1a17",
        muted: "#6f685d",
        rule: "#d8cfbf",
        oxblood: "#7a2e2a",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        serif: ['"EB Garamond"', "Georgia", "serif"],
      },
    },
  },
} satisfies Config;
