import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@macmotp\/sirius-ui-auth$/, replacement: fileURLToPath(new URL('../../packages/auth/src/index.ts', import.meta.url)) },
      { find: /^@macmotp\/sirius-ui-ecommerce$/, replacement: fileURLToPath(new URL('../../packages/ecommerce/src/index.ts', import.meta.url)) },
      { find: /^@macmotp\/sirius-ui-vue$/, replacement: fileURLToPath(new URL('../../packages/vue/src/index.ts', import.meta.url)) },
    ],
    dedupe: ['vue'],
  },
})
