import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // You might need to configure the server if you're using environment variables or a specific port
  // server: { port: 3000 }
});