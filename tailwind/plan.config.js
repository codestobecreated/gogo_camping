// Plan your visit page (/plan-your-visit/) – colours and fonts from the Figma "GOGO Redesign" file.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: ["../app/(plan)/**/*.js", "../components/plan-your-visit/**/*.js"],
  },
  theme: {
    extend: {
      colors: {
        plan: {
          sage: "#A0B385",
          "sage-card": "#94A77A",
          moss: "#21402F",
          forest: "#082916",
          map: "#103520",
          night: "#09120F",
          "night-card": "#111A17",
          rust: "#A8462D",
          "rust-dark": "#853926",
          olive: "#85831A",
          khaki: "#CBBDA0",
          sand: "#F1EADD",
          cream: "#F8F4E9",
          paper: "#F8F4EA",
          ink: "#1D211C",
          lemon: "#E3D64B",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
};
