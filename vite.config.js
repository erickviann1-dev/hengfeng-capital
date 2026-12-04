import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { localContactApi } from './server/local-contact.js';
export default defineConfig({ plugins: [react(), localContactApi()], build: { sourcemap: false } });
