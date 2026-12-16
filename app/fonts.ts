import localFont from 'next/font/local';

// Las fuentes se sirven desde el propio dominio, se precargan en el <head>
// y usan font-display: block para que nunca se vea una fuente distinta antes
// de la definitiva (sin "swap").
export const serif = localFont({
  src: [
    { path: '../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  display: 'block',
  preload: true,
  variable: '--font-serif',
});

export const sans = localFont({
  src: [
    { path: '../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  display: 'block',
  preload: true,
  variable: '--font-sans',
});
