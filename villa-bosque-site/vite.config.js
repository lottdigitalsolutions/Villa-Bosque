import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { AIRBNB_ICAL_URL, parseIcalBooked } from './api/ical.js';

function airbnbIcalDevPlugin() {
  return {
    name: 'airbnb-ical-dev',
    configureServer(server) {
      server.middlewares.use('/api/ical', async (req, res) => {
        try {
          const upstream = await fetch(AIRBNB_ICAL_URL, {
            headers: {
              'User-Agent': 'VillaBosque-CalendarSync/1.0',
              Accept: 'text/calendar, text/plain, */*',
            },
          });
          if (!upstream.ok) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: `Airbnb iCal retornou HTTP ${upstream.status}` }));
            return;
          }
          const text = await upstream.text();
          const booked = parseIcalBooked(text);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ ok: true, updatedAt: new Date().toISOString(), count: booked.length, booked }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: err?.message || 'Erro ao sincronizar iCal' }));
        }
      });
    },
  };
}

// Duas páginas: a tela de escolha (/) e o site da Villa Bosque (/villa-bosque/).
export default defineConfig({
  plugins: [react(), airbnbIcalDevPlugin()],
  build: {
    assetsDir: 'static', // "assets/" fica livre para as fotos em public/assets
    rollupOptions: {
      input: {
        escolha: resolve(import.meta.dirname, 'index.html'),
        villa: resolve(import.meta.dirname, 'villa-bosque/index.html'),
      },
    },
  },
});
