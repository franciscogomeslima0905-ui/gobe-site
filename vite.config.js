import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Endereço do site (a Netlify preenche sozinha a variável URL na hora de publicar).
// Usado para a foto e o link da prévia ao compartilhar no WhatsApp e no Instagram.
const SITE_URL = (process.env.URL || '').replace(/\/$/, '');

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'endereco-do-site',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    },
  ],
});
