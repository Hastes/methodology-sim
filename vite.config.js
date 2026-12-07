import { defineConfig } from 'vite';

// Относительные пути к ассетам: страница работает и на github.io/<repo>/, и из файла
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true }
});
