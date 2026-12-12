// Every other page (blogs, gallery, book, events, admin calendar/events, ID upload):
// default Tailwind theme, as on the static site.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: ["../content/*.html", "../public/**/*.js", "../app/**/*.js"],
  },
  theme: { extend: {} },
};
