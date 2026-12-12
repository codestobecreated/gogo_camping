// Rental page and CMS admin dashboard – the "brand" green scale they used.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: [
      "../content/rental*.html",
      "../public/**/*.js",
      "../app/(rental)/**/*.js",
      "../app/(cms)/**/*.js",
    ],
  },
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#0D7A57",
          800: "#09593f",
          900: "#06422f",
        },
      },
    },
  },
};
