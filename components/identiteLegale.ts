/**
 * Identité légale affichée dans les mentions légales et en pied de page.
 * Une seule source : compléter ici, tout le site suit.
 */

export interface Mandant {
  /** Raison sociale du titulaire de la carte professionnelle (ex. « I@D France SAS »). */
  raisonSociale: string;
  adresse: string;
  /** Numéro de carte professionnelle « Transactions sur immeubles et fonds de commerce ». */
  carteNumero: string;
  /** CCI qui a délivré la carte. */
  carteCci: string;
  /** Garant financier et montant, assureur RCP : tels que fournis par le mandant. */
  garantieFinanciere: string;
  assuranceRcp: string;
  /** URL du barème des honoraires du mandant (arrêté du 10 janvier 2017). */
  baremeUrl: string;
  /** Médiateur de la consommation du mandant : nom et site. */
  mediateur: string;
}

export const IDENTITE = {
  nom: 'Mickaël Lima (Michael Lima dos Santos)',
  qualite: 'Agent commercial immobilier',
  adresse: '328 Rue des Fontanettes, 01220 Divonne-les-Bains',
  telephone: '07 69 31 35 02',
  telephoneHref: 'tel:+33769313502',
  email: 'mickainvest@gmail.com',
  /** Immatriculation au registre spécial des agents commerciaux (RSAC). À COMPLÉTER. */
  rsacNumero: '',
  /** Greffe d'immatriculation, ex. « Bourg-en-Bresse ». À COMPLÉTER. */
  rsacGreffe: '',
  /** SIREN, s'il diffère du numéro RSAC. Optionnel. */
  siren: '',
  /**
   * Titulaire de la carte professionnelle pour le compte duquel il exerce.
   * null pendant la transition (aucune habilitation) ; renseigner les données I@D à l'arrivée.
   */
  mandant: null as Mandant | null,
};

/** « RSAC de Bourg-en-Bresse n° 123 456 789 », ou chaîne vide si non renseigné. */
export const mentionRsac = (): string =>
  IDENTITE.rsacNumero
    ? `immatriculé au RSAC${IDENTITE.rsacGreffe ? ` de ${IDENTITE.rsacGreffe}` : ''} sous le n° ${IDENTITE.rsacNumero}`
    : '';

/** Ligne courte pour le pied de page. */
export const ligneLegale = (): string => {
  const parts = [`Mickaël Lima, ${IDENTITE.qualite.toLowerCase()}`];
  const rsac = mentionRsac();
  if (rsac) parts.push(rsac);
  if (IDENTITE.mandant) {
    parts.push(
      `agissant pour le compte de ${IDENTITE.mandant.raisonSociale}, titulaire de la carte professionnelle n° ${IDENTITE.mandant.carteNumero} délivrée par la ${IDENTITE.mandant.carteCci}`,
    );
  }
  return parts.join(', ') + '.';
};
