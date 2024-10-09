



module.exports = {
  content: [
    './views/**/*.html', // Tell Tailwind to look for HTML files in the views directory
    './public/**/*.html',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('daisyui'),
  ],
  daisyui: {
    themes: ["dim"] // You can specify any theme you like or stick with "dim"
  },
}

