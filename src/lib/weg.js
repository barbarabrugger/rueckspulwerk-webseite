// Interne Links: auf der echten Seite /werkstatt/, in der Vorschau werkstatt.html (relativ, flache Dateien).
// SEITE_BASIS setzt einen Unterpfad (z. B. /rueckspulwerk-webseite/ auf github.io, solange die Domain noch nicht zeigt).
import seite from '../daten/seite.json';
const vorschau = process.env.VORSCHAU === '1';
export const basis = (process.env.SEITE_BASIS || seite.adresse?.basis || '/').replace(/^\/?/, '/').replace(/\/?$/, '/');

export function weg(name = '') {
  if (vorschau) return name ? `${name}.html` : 'index.html';
  return name ? `${basis}${name}/` : basis;
}

export function bild(datei) {
  return vorschau ? `bilder/${datei}` : `${basis}bilder/${datei}`;
}

export function datei(name) {
  return vorschau ? name : `${basis}${name}`;
}

export const istVorschau = vorschau;
