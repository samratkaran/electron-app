import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  base:'./',
  build: {
    outDir: 'dist-react'
  },
   server: {
    host: true,
    strictPort: true,
    port: 5123, // React dev server
    watch: {
      // IMPORTANT: Watch the backend folder to auto-restart on changes
      ignored: [
        // Ignore node_modules in backend too
        '**/node_modules/**',
        // Ignore dist folder itself
        'dist-electron/**',
      ],
    },
  },
})
