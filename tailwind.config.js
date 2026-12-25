import forms from '@tailwindcss/forms'
import containers from '@tailwindcss/container-queries'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  plugins: [forms, containers],
  theme: {
    extend: {
      colors: { cream: '#F3EFEA', 'cream-soft': '#FAF7F3', surface: '#FFFFFF', ink: '#141414', 'ink-muted': '#55514D', 'border-hairline': '#D8D1C9', 'orange-accent': '#F66018', 'orange-deep': '#A83800', 'on-orange': '#FFFFFF' },
      fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], body: ['"Plus Jakarta Sans"', 'sans-serif'], mono: ['"Spline Sans Mono"', 'monospace'] },
      fontSize: {
        'hero-lg': ['76px', { lineHeight: '78px', letterSpacing: '-2.6px', fontWeight: '500' }],
        'hero-mobile': ['40px', { lineHeight: '44px', letterSpacing: '-1.3px', fontWeight: '500' }],
        'section-lg': ['44px', { lineHeight: '48px', letterSpacing: '-1.5px', fontWeight: '500' }],
        'section-mobile': ['30px', { lineHeight: '35px', letterSpacing: '-0.8px', fontWeight: '500' }],
        'title-lg': ['22px', { lineHeight: '28px', letterSpacing: '-0.4px', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '-0.1px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '500' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.9px', fontWeight: '500' }],
      },
      borderRadius: { sm: '6px', DEFAULT: '12px', lg: '20px', full: '9999px' },
      spacing: { xs: '6px', sm: '12px', md: '20px', lg: '32px', xl: '48px', section: '96px' },
    },
  },
}
