// Rückspulwerk: Projekt-Webseite (Etappe 1 «Schaufenster»)
// VORSCHAU=1 baut flache Dateien (werkstatt.html) für die private Vorschau,
// sonst schöne Adressen (/werkstatt/) für die echte Seite.
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

const seite = JSON.parse(readFileSync(new URL('./src/daten/seite.json', import.meta.url), 'utf-8'));

const vorschau = process.env.VORSCHAU === '1';

export default defineConfig({
  site: process.env.SEITE_URL || 'https://rueckspulwerk.ch',
  base: process.env.SEITE_BASIS || seite.adresse?.basis || '/',
  trailingSlash: vorschau ? 'ignore' : 'always',
  build: { format: vorschau ? 'file' : 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
