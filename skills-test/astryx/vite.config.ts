import {defineConfig} from 'vite';

// No React plugin: Vite 8 compiles TSX with the automatic JSX runtime on its
// own, and @vitejs/plugin-react 6 could not be installed beside
// @astryxdesign/cli (peer conflict on @babel/core 7 vs 8).
export default defineConfig({
  server: {port: 8745, strictPort: true},
  preview: {port: 8745, strictPort: true},
});
