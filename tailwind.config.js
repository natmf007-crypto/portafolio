/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Jost", "Futura", "Century Gothic", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        night: "#07080b",
        surface: "#0d0f14",
        panel: "#12151c",
        bone: "#efeae2",
        mute: "#8b8f99",
        gold: "#c9a96a",
        "gold-soft": "#e6cd96",
        ruby: "#c2285a",
        emerald: "#19b38a",
        sapphire: "#4f7cff",
        hair: "rgba(239,234,226,0.1)",
      },
      keyframes: {
        drift1: {
          "0%": { transform: "translate(0,0) scale(1)" },
          "100%": { transform: "translate(12vw,8vh) scale(1.2)" },
        },
        drift2: {
          "0%": { transform: "translate(0,0) scale(1.1)" },
          "100%": { transform: "translate(-10vw,10vh) scale(0.9)" },
        },
        drift3: {
          "0%": { transform: "translate(0,0) scale(1)" },
          "100%": { transform: "translate(-8vw,-9vh) scale(1.25)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" },
          "50%": { transform: "translateY(-14px) rotate(calc(var(--r,0deg) + 1.5deg))" },
        },
        spinslow: { to: { transform: "rotate(360deg)" } },
        shine: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "60%,100%": { transform: "translateX(260%) skewX(-20deg)" },
        },
        scrollline: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "50.01%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        hue: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        drift1: "drift1 22s ease-in-out infinite alternate",
        drift2: "drift2 26s ease-in-out infinite alternate",
        drift3: "drift3 30s ease-in-out infinite alternate",
        floaty: "floaty 7s ease-in-out infinite",
        spinslow: "spinslow 24s linear infinite",
        shine: "shine 4.5s ease-in-out infinite",
        scrollline: "scrollline 2.4s cubic-bezier(0.65,0,0.35,1) infinite",
        hue: "hue 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
