// ─────────────────────────────────────────────────────────────
// Réglages généraux du site, à modifier ici selon ta situation.
// ─────────────────────────────────────────────────────────────

/**
 * La situation professionnelle, affichée en haut de l'accueil :
 * - 'disponible' : point vert qui pulse, « Disponible »
 * - 'enPoste'    : point lavande, « En poste · ouverte aux échanges »
 * - 'masque'     : rien n'est affiché
 * Les textes se trouvent dans fr.ts et en.ts (bloc « statut »).
 */
export const statut: 'disponible' | 'enPoste' | 'masque' = 'enPoste';

export const liens = {
  email: 'Wendyasmatico@hotmail.fr',
  linkedin: 'https://www.linkedin.com/in/wendyasmatico/',
  github: 'https://github.com/WendyA17',
  cv: '/cv-wendy-asmatico.pdf',
};


export const hebergeur = {
  nom: 'Vercel Inc.',
  adresse: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
  site: 'https://vercel.com',
};