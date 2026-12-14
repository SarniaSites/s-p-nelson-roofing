/** @type {import('tailwindcss').Config} */
// S P Nelson Roofing. Every colour is sampled from the client's own logo (_fb-pack/images/profile.jpg)
// or cover photo (_fb-pack/images/cover.jpg). See the README brand table.
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ACTION: the red of the logo's stepped roof (#DC3735), deepened so white text passes 5:1.
        // Reserved for Call, Quote, links and focus rings.
        action: { DEFAULT: '#C42A2B', 700: '#A82123', 800: '#8C1B1D' },
        // BRAND: the logo lettering (#93121B) and the dark roof band under the steps (#4D1211).
        brand: { DEFAULT: '#93121B', 700: '#7E1018', dark: '#4D1211' },
        // BLUSH: the pale pink anti-aliasing in the logo (#E6A8A8 / #FBD9D6); small accents on dark grounds.
        blush: { DEFAULT: '#E6A8A8', 100: '#FBD9D6' },
        // NIGHT: the logo's roof band (#4D1211) taken almost to black. Hero, contact and footer ground.
        night: { DEFAULT: '#2A1012', 800: '#361416', 700: '#4A1D1F' },
        // SLATE: the new slates in the cover photo (#484C53 / #666B74) and its pale sky (#E3E7EC).
        slate: { DEFAULT: '#484C53', 500: '#666B74', 300: '#B6BCC6', 200: '#E3E7EC', 100: '#EEF0F3' },
        // SURFACE: the logo's white ground (#FEFEFD) warmed a touch toward its pink (#FBD9D6).
        surface: { DEFAULT: '#F6F4F2', 50: '#FBFAF9', 200: '#EAE5E2' },
        // INK: body text, a dark tinted toward the logo maroon. Muted ink for secondary text.
        ink: { DEFAULT: '#26191A', muted: '#5A4E4F' },
        cream: '#F4EDE8',
      },
      fontFamily: {
        // Display: the logo is set in heavy roman capitals; Zilla Slab is the sturdier, trade version of that.
        display: ['"Zilla Slab"', 'Rockwell', 'Georgia', 'serif'],
        // Body: Work Sans, plain and easy to read at 17-18px.
        sans: ['"Work Sans Variable"', '"Work Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1220px' },
    },
  },
  plugins: [],
};
