import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': '/src' },
    dedupe: ['react', 'react-dom', '@tiptap/core', '@tiptap/pm'],
  },
  optimizeDeps: {
    // Exclude the drag-handle package from pre-bundling so it uses the same
    // ESM React instance as the main app (prevents duplicate React / invalid hook errors)
    exclude: ['@tiptap/extension-drag-handle-react', '@tiptap/extension-drag-handle'],
  },
})
