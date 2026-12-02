// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.petletras.felcs.ufrn.br',
  vite: {
    plugins: [tailwindcss()]
  }
});
