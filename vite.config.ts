import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import tidewave from 'tidewave/vite-plugin'
import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
export default defineConfig({
  server: {
    port: 3000,
    allowedHosts: ["tidewave-test.test", "localhost"]
  },
  plugins: [
    tailwindcss(),
    tsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tanstackStart({
      srcDirectory: 'src',
    }),
    viteReact(),
    nitro(),
    tidewave(),
  ],
})
