export function lire<T>(cle: string, defaut: T): T {
  try {
    const texte = localStorage.getItem(cle);
    return texte ? JSON.parse(texte, (k, v) => k === 'date' || k === 'dateReservation' ? new Date(v) : v) : defaut;
  } catch { return defaut; }
}
