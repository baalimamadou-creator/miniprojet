import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

function page(path) {
  return fileURLToPath(new URL(path, import.meta.url));
}

export default defineConfig({
  server: {
    open: true,
  },
  build: {
    rollupOptions: {
      input: {
        index: page('./index.html'),
        search: page('./search.html'),
        movie: page('./movie.html'),
      },
    },
  },
});
