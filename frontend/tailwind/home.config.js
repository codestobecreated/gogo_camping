// Home page (/) – same theme the page set inline with the Tailwind CDN.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: ["../content/home.html", "../public/**/*.js", "../app/(home)/**/*.js"],
  },
  theme: {
    extend: {
      colors: {
        gogo: {
          overallBg: "#F1EBDD",
          footerBg: "#E6DECD",
          btnGreen: "#173D2B",
          btnGreenHover: "#22533c",
          btnOrange: "#A8462D",
          btnOrangeHover: "#bd5338",
          btnCream: "#F8F4EA",
          btnCreamHover: "#ede7d8",
          textGreen: "#85831A",
          textCream: "#F8F4EA",
          iconColor: "#A8462D",
          darkGreen: "#173D2B",
          darkForest: "#112219",
          nightBlack: "#0a0f0d",
          charcoal: "#222521",
          muted: "#6a7165",
          borderLight: "rgba(23, 61, 43, 0.12)",
          cardBg: "#FAF7F0",
        },
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["DM Sans", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
    },
  },
};
