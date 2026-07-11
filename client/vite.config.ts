import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import  magicPreloader  from  'vite-plugin-magic-preloader'
import path from 'path'


export default defineConfig({
  plugins: [react(), magicPreloader()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.ts'
  },
  optimizeDeps: {
    include: [
      'react-router-dom',
      '@mantine/core',
      '@mantine/hooks',
      '@phosphor-icons/react'
    ],
  },
  build: {
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('react-dom')) return 'react-dom'
          if (id.includes('react-router')) return 'router'
          if (id.includes('@mantine')) return 'mantine'
          if (id.includes('@phosphor-icons')) return 'icons'
        
          if (id.includes('react') && id.includes('node_modules')) {
            return 'react-vendor'
          }
        
          if (id.includes('node_modules')) return 'vendor'
        }
      }
    }
  }
})