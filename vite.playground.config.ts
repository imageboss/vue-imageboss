import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  root: resolve(__dirname, 'playground'),
  resolve: {
    alias: {
      '@imageboss/vue': resolve(__dirname, 'src/index.ts'),
    },
  },
  server: {
    port: 5174,
  },
});
