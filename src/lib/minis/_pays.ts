/** Choix du pays, commun aux outils multi-pays (boutons, vide par défaut, retenu de page en page). */
export const PAYS = ['au', 'ca', 'ie', 'nz'] as const;
export type Pays = (typeof PAYS)[number];
export const paysInput = (label = 'Which country’s check?') => ({ id: 'pays', label, def: 0, choisir: 'Choose the country', options: [{ value: '1', label: 'Australia' }, { value: '2', label: 'Canada' }, { value: '3', label: 'Ireland' }, { value: '4', label: 'New Zealand' }], remember: 'policecheckcost-pays' });
export const paysOf = (v: Record<string, number>): Pays | null => (v.pays ? PAYS[v.pays - 1] : null);
