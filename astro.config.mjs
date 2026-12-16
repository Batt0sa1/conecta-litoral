import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Dirección oficial del sitio (Cloudflare Pages). La copia en GitHub Pages usa el `base` de abajo.
  site: 'https://conectalitoral.cl',
  base: '/conecta-litoral/',
  integrations: [tailwind()],
  output: 'static',
});
