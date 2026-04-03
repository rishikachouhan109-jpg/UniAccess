import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Agar 5173 busy hai toh error dega, naya port nahi lega
    strictPort: false, // Isse Vite automatically next available port le lega
  },
})