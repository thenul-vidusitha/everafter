import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes asset paths relative, so the site works at
// https://<user>.github.io/<repo>/ without hard-coding the repo name.
export default defineConfig({
  plugins: [react()],
  base: './',
});
