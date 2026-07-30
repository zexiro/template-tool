// Tailwind v4 runs entirely through this PostCSS plugin. Do not remove it:
// without it the build succeeds but ships zero CSS and the site renders unstyled.
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
