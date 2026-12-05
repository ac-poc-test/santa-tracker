import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Listen on all interfaces, not only localhost, so the container is reachable from outside.
  // The port comes from PORT at runtime.
  server: { host: true },
});
