/**
 * Période de transition (décembre 2026) : Mickaël Lima quitte B2M Immo et rejoint I@D France.
 * Entre les deux, il n'a pas d'attestation d'habilitation : le site ne doit proposer
 * ni mandat, ni estimation, ni collecter de demandes de vente.
 *
 * true  : offres suspendues (pages mandats/estimation remplacées par un avis, formulaires
 *         et boutons d'estimation masqués).
 * false : tout revient comme avant. À repasser à false seulement une fois l'attestation
 *         I@D reçue ET les mentions I@D ajoutées (voir MentionsLegales.tsx).
 * Inventaire : _ELEMENTS-RETIRES-2026-12-02/ELEMENTS-RETIRES.md (dossier local).
 */
export const ACTIVITE_SUSPENDUE = true;

export const TRANSITION_TITRE = 'Nouvelle collaboration en cours';
export const TRANSITION_TEXTE =
  'Mickaël Lima rejoint un nouveau réseau immobilier. Les mandats et les estimations reprendront très prochainement. Vous pouvez toujours le joindre par téléphone ou par email.';
