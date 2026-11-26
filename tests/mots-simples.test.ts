import { describe, expect, it } from 'vitest';
import { expliquer } from '../src/lib/mots-simples';

describe('mots de la loi en mots simples', () => {
  it('explique la première apparition seulement, hors titres et tableaux', () => {
    const h = expliquer('<h2>The apostille</h2><p>An apostille is needed. Another apostille.</p><table><td>apostille</td></table>');
    expect(h.match(/data-mot-simple/g)).toHaveLength(1);
    expect(h).toContain('<p>An apostille <span data-mot-simple');
    expect(h).toContain('<h2>The apostille</h2>');
  });
  it('rien si la page explique déjà le terme', () => {
    expect(expliquer('<p>A record suspension (a pardon) and a record suspension.</p>')).not.toContain('data-mot-simple');
  });
});
