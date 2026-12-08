// Tailwind CSS for every page of the site.
// - Every Tailwind class starts with "tw-" (for example tw-flex, tw-gap-4, md:tw-grid-cols-2).
//   The prefix keeps Tailwind from clashing with the design's own class names (grid, sticky, hidden...),
//   so the pages look exactly like your designs.
// - preflight is off: Tailwind's reset would change the design's fonts, margins and buttons.
export default {
  prefix: 'tw-',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      // Apex brand colours, same values as the design CSS
      colors: {
        blue: { DEFAULT: '#255DC8', 2: '#1B4AA6', sky: '#8FB0FF' },
        ink: { DEFAULT: '#0B0D12', 2: '#131824', 3: '#1B2130' },
        mist: '#F8F9FF',
        line: { DEFAULT: '#E2E6F2', dark: 'rgba(255,255,255,.1)' },
        slate: { DEFAULT: '#5B6275', 2: '#98A1B8' },
        lime: '#C6FF3D',
        red: '#E5484D',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      // The design's own breakpoints, e.g. max700:tw-hidden = hidden on screens 700px and narrower.
      screens: {
        max1320: { raw: "(max-width:1320px)" },
        max1180: { raw: "(max-width:1180px)" },
        max1000: { raw: "(max-width:1000px)" },
        max980: { raw: "(max-width:980px)" },
        max900: { raw: "(max-width:900px)" },
        max860: { raw: "(max-width:860px)" },
        max760: { raw: "(max-width:760px)" },
        max700: { raw: "(max-width:700px)" },
        max600: { raw: "(max-width:600px)" },
        max480: { raw: "(max-width:480px)" },
        max420: { raw: "(max-width:420px)" },
        max380: { raw: "(max-width:380px)" },
        min1720: { raw: "(min-width:1720px)" },
        finepointer: { raw: "(pointer:fine)" },
        motionok: { raw: "(prefers-reduced-motion:no-preference)" },
        nohover: { raw: "(hover:none)" },
        reducemotion: { raw: "(prefers-reduced-motion:reduce)" },
      },
    },
  },
  plugins: [],
};
