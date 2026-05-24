import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

export default defineConfig(({ mode }) => {
  const envMode = mode === 'dev' ? 'dev' : mode
  const env = loadEnv(envMode, process.cwd(), '')
  const isProduction = mode === 'production'
  const isTest = mode === 'test'

  return {
    plugins: [
      react(),
      tailwindcss(),
      svgr(),
      createSvgIconsPlugin({
        iconDirs: [path.resolve(process.cwd(), 'src/assets/svg')],
        symbolId: 'icon-[dir]-[name]',
        inject: 'body-last',
        customDomId: '__svg__icons__dom__',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      open: false,
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: isTest,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: isProduction,
          drop_debugger: isProduction,
        },
      },
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('react-dom') || id.includes(`${path.sep}react${path.sep}`)) {
              return 'react'
            }

            if (id.includes(`${path.sep}react-router${path.sep}`)) {
              return 'router'
            }

            if (id.includes(`${path.sep}zustand${path.sep}`)) {
              return 'zustand'
            }

            if (id.includes(`${path.sep}axios${path.sep}`)) {
              return 'axios'
            }

            if (id.includes(`${path.sep}ahooks${path.sep}`)) {
              return 'ahooks'
            }

            return undefined
          },
        },
      },
    },
    define: {
      __APP_ENV__: JSON.stringify(env.VITE_APP_ENV),
      'import.meta.env.VITE_APP_ENV': JSON.stringify(env.VITE_APP_ENV),
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(env.VITE_API_BASE_URL),
      'import.meta.env.VITE_APP_TITLE': JSON.stringify(env.VITE_APP_TITLE),
    },
  }
})