import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Optimize for production
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    // Code splitting
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animation: ['gsap', 'lenis'],
        },
      },
    },
  },
  // For GitHub Pages deployment with custom base path
  // Uncomment and set your repo name if deploying to GitHub Pages:
  // base: '/your-repo-name/',
})
