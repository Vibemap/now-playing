/**
 * SF LIVE — Tailwind preset
 * Carries the SF LIVE design tokens so any Tailwind project can build on-brand.
 * Usage:  presets: [require('./tailwind-preset.js')]
 * Then use classes like: text-sfl-red, bg-sfl-navy, font-display, max-w-container
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        sfl: {
          red:   '#db1e3a',
          'red-hover': '#b81830',
          navy:  '#142a51',
          gold:  '#f5d983',
          'gold-hover': '#ecca5f',
          white: '#ffffff',
          black: '#000000',
          gray: {
            50:  '#fafafa',
            100: '#f5f5f5',
            150: '#ebebeb',
            200: '#e6e4e8',
            300: '#bdbdbd',
            600: '#777777',
            800: '#333333',
            900: '#0c0c0c',
          },
        },
      },
      fontFamily: {
        display: ['"Obviously Wide"', '"Arial Narrow"', 'system-ui', 'sans-serif'],
        body:    ['"Barlow"', '"Open Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'sfl-xs':  '0.75rem',
        'sfl-sm':  '0.875rem',
        'sfl-base':'1rem',
        'sfl-lg':  '1.125rem',
        'sfl-xl':  '1.5rem',
        'sfl-2xl': '2rem',
        'sfl-3xl': '2.75rem',
        'sfl-4xl': '3.75rem',
      },
      maxWidth: {
        container: '1400px',
        'container-narrow': '750px',
      },
      borderRadius: {
        'sfl-sm': '4px',
        'sfl-md': '8px',
        'sfl-lg': '16px',
        'sfl-pill': '999px',
      },
      boxShadow: {
        'sfl-sm': '0 1px 3px rgba(0,0,0,0.10)',
        'sfl-md': '0 4px 16px rgba(0,0,0,0.12)',
        'sfl-lg': '0 12px 32px rgba(0,0,0,0.18)',
      },
    },
  },
};
