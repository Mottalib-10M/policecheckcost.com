/**
 * Mots de la loi expliqués en mots simples (testeurs naïfs, tours 1 à 4 : la lectrice senior décroche sur PA1P, caveat,
 * grant, intestacy…). À la PREMIÈRE apparition d'un terme dans le texte courant d'une page, on ajoute sa définition entre
 * parenthèses. Jamais dans un titre, un lien, un résumé de repli ni un tableau ; jamais si la page l'explique déjà
 * (terme suivi d'une parenthèse quelque part). Définitions volontairement générales : chaque fait chiffré reste dans le texte.
 */
const MOTS: Array<[RegExp, string]> = [
  [/\bspent\b/i, 'treated by law as if it had not happened, so it need not be declared for most purposes'],
  [/\brecord suspension\b/i, 'a decision of the Parole Board of Canada that keeps a criminal record apart from other records; it used to be called a pardon'],
  [/\bsummary conviction\b/i, 'in Canada, the less serious way a case is tried'],
  [/\bindictable\b/i, 'in Canada, the more serious way a case is tried'],
  [/\bDistrict Court\b/, 'the lowest criminal court in Ireland'],
  [/\bcustodial sentence\b/i, 'a sentence served in prison or detention'],
  [/\bdischarges?\b/i, 'a finding of guilt without a conviction being recorded'],
  [/\bvetting disclosure\b/i, 'the document the Garda Vetting Bureau sends to the organisation'],
  [/\bLivescan\b/, 'fingerprints taken digitally on a scanner'],
  [/\bstatutory declaration\b/i, 'a written statement you declare true before an authorised person'],
  [/\bapostille\b/i, 'an official stamp that makes a document valid in another country'],
];
/** Balises dont le texte ne reçoit jamais d'explication (titres, liens, replis, tableaux, code). */
const SAUTE = /^(?:a|h[1-6]|summary|th|td|caption|script|style|code|button|label|option|select)$/i;

export function expliquer(html: string): string {
  const texte = html.replace(/<[^>]*>/g, ' ');
  // Déjà expliqué sur la page : « terme (…) » ou « … (terme) ».
  const restants = MOTS.filter(([re]) => !new RegExp(`${re.source}\\s*\\(|\\(${re.source}\\)`, re.flags).test(texte));
  const morceaux = html.split(/(<[^>]*>)/);
  const pile: string[] = [];
  let apresLien = '';
  for (let k = 0; k < morceaux.length; k++) {
    const m = morceaux[k];
    if (m.startsWith('<')) {
      const t = /^<\s*(\/)?\s*([a-zA-Z0-9]+)/.exec(m);
      if (t && SAUTE.test(t[2]) && !m.endsWith('/>')) { if (t[1]) pile.pop(); else pile.push(t[2]); }
      // Terme dans le texte d'un lien (« form PA1P ») : son explication suit le lien, hors du lien.
      if (t?.[1] && t[2].toLowerCase() === 'a' && apresLien) { if (!/^\s*\(/.test(morceaux[k + 1] ?? '')) morceaux[k] = m + apresLien; apresLien = ''; }
      continue;
    }
    const dansLien = pile.length === 1 && pile[0].toLowerCase() === 'a';
    if ((pile.length && !dansLien) || !m.trim()) continue;
    // Positions lues sur le texte d'origine : une définition insérée n'est jamais elle-même expliquée.
    const ajouts: Array<[number, string]> = [];
    for (let n = 0; n < restants.length; n++) {
      const [re, def] = restants[n];
      const r = re.exec(m);
      if (!r) continue;
      const fin = r.index + r[0].length;
      restants.splice(n--, 1);
      const x = ` <span data-mot-simple>(${def})</span>`;
      if (dansLien) apresLien += x; else if (!/^\s*\(/.test(m.slice(fin))) ajouts.push([fin, x]);
    }
    if (dansLien) continue;
    morceaux[k] = ajouts.sort((a, b) => b[0] - a[0]).reduce((s, [i, x]) => s.slice(0, i) + x + s.slice(i), m);
  }
  return morceaux.join('');
}

/** Texte brut (résumé replié, sans HTML) : mêmes explications, sans balise. */
export const expliquerTexte = (t: string) => expliquer(t).replace(/<\/?span[^>]*>/g, '');
