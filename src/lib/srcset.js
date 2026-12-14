import { bild } from './weg.js';

// srcset aus den Varianten der Schleuse (kleinere Breiten zuerst, Original zuletzt)
export function srcset(b) {
  const teile = (b.varianten || []).map((v) => `${bild(v.datei)} ${v.breite}w`);
  teile.push(`${bild(b.datei)} ${b.breite}w`);
  return teile.join(', ');
}
