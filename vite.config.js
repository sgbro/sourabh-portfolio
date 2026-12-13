import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Split the large libraries into their own chunks so no single file crosses
// Vite's 500 kB warning and each can be cached separately. Every other
// dependency (React and the small helpers MUI and Framer Motion share) goes
// into one "vendor" chunk, so chunks never import each other in a cycle.
const vendorChunks = {
  mui: ['@mui', '@emotion'],
  motion: ['framer-motion', 'motion-dom', 'motion-utils'],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          for (const [chunk, packages] of Object.entries(vendorChunks)) {
            if (packages.some((pkg) => id.includes(`/node_modules/${pkg}/`))) {
              return chunk
            }
          }
          return 'vendor'
        },
      },
    },
  },
})
