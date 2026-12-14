// Interne Links: auf der echten Seite /werkstatt/, in der Vorschau werkstatt.html (relativ, flache Dateien)
const vorschau = process.env.VORSCHAU === '1';

export function weg(name = '') {
  if (vorschau) return name ? `${name}.html` : 'index.html';
  return name ? `/${name}/` : '/';
}

export function bild(datei) {
  return vorschau ? `bilder/${datei}` : `/bilder/${datei}`;
}

export const istVorschau = vorschau;
