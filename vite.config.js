import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    // The site is served from https://RamanSlinka.github.io/portfolio
    base: '/portfolio/',
    plugins: [react()],
    server: {port: 3000},
    build: {outDir: 'build'},
});
