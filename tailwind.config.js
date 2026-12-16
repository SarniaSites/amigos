/** Amigos — colours sampled from the pack's own artwork. */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // brand: the deep night blue that fills the Facebook banner (cover.png, 56% of pixels)
        // club: the banner's night blue taken almost to black, for the dark club grounds
        club: '#0b0a1a',
        night: { DEFAULT: '#161435', deep: '#0e0d24', soft: '#232056', line: '#34307a' },
        // action: the lime of the AMIGOS lettering and the sombrero skull mark (profile.jpg)
        lime: { DEFAULT: '#c3fc87', soft: '#dcfdb8', deep: '#3f6a12' },
        // accent: the hot orange from the banner glow, used once per page for the Devil's Breath heat
        heat: { DEFAULT: '#e45714', deep: '#b9270a' },
        // neutrals tinted toward the night blue / warm paper (never pure black or white)
        ink: '#17162b',
        mist: '#d6d3ea',
        paper: { DEFAULT: '#f3eee4', 2: '#e8e1d2' },
      },
      fontFamily: {
        // tall condensed capitals, like the AMIGOS lettering on the banner and posters
        display: ['"Big Shoulders Display Variable"', '"Arial Narrow"', 'sans-serif'],
        sans: ['"Work Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1240px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
