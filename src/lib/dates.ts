export function dateDuJour(d = new Date()): string {
  const g = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
  try {
    const h = new Intl.DateTimeFormat('fr-FR-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(d).replace(/\s*AH$/, '').replace(/\s*ère.*$/, '');
    return `${g} · ${h}`;
  } catch { return g; }
}
export function salutation(d = new Date()): string {
  return 'Assalamu ‘alaykoum';
}
