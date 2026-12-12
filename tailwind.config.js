/** @type {import('tailwindcss').Config} */
// S P Nelson Roofing. Every colour was sampled from the client's own logo
// (_fb-pack/images/profile.jpg) or their Facebook cover photo of a slate roof
// (_fb-pack/images/cover.jpg). See README for the table.
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ACTION: the red of the "S.P NELSON ROOFING" lettering in the logo (#93121B).
        // Reserved for things you can tap: Call, Get a quote, links, focus rings.
        action: { DEFAULT: '#93121B', 700: '#7A0F16', 800: '#610C12', 100: '#F6DEDF' },
        // BRAND: the stepped tiles on the logo's roof (#BE1109). Small fills and rules only.
        brand: { DEFAULT: '#BE1109' },
        // MAROON: the dark roof line under the tiles in the logo (#4E1011). Footer ground.
        maroon: { DEFAULT: '#4E1011', 900: '#3A0C0D' },
        // INK: the banner's slate (#484C53) taken down to a near-black, never #000.
        ink: { DEFAULT: '#1E2227', 800: '#2A2F35', 600: '#484C53', 500: '#5C616A' },
        // SURFACE: the banner's pale sky and lead flashing (#E3E7EC), lifted to an off-white.
        surface: { DEFAULT: '#F3F4F5', 50: '#F9FAFA', 200: '#E3E7EC', 300: '#CDD3DA' },
      },
      fontFamily: {
        // Display: the logo is set in heavy roman capitals, so a bold transitional serif.
        display: ['"Libre Baskerville"', 'Georgia', '"Times New Roman"', 'serif'],
        // Body: a sturdy, plain grotesque from the same family of revivals.
        sans: ['"Libre Franklin Variable"', '"Libre Franklin"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1220px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
