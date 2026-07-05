import { crx } from '@crxjs/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import manifest from './manifest.json' with { type: 'json' };

export default defineConfig({
  plugins: [react(), crx({ manifest })],
  // relative base so the popup's module scripts resolve correctly inside the
  // chrome-extension:// origin (avoids the octet-stream MIME / load failures).
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      // extra HTML entry for the auto-opened reminder window (reminderMode='window')
      input: {
        reminder: 'src/popup/reminder.html',
      },
    },
  },
  server: {
    port: 5174,
  },
});
