import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    // Sitemap faqat client build'da (SSR build alohida outDir'ga yoziladi).
    !isSsrBuild &&
      sitemap({
        hostname: 'https://javohir.ru',
        changefreq: 'monthly',
        priority: 1.0,
        generateRobotsTxt: false,
        exclude: ['/404'],
      }),
  ],
  ssr: {
    // styled-components CJS/ESM interop'i Node'da buziladi — bundle qilamiz.
    noExternal: ['styled-components'],
  },
}))
