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
  nom: 'Mickaël Lima Dos Santos',
  qualite: 'Agent commercial immobilier',
  adresse: '328 Rue des Fontanettes, 01220 Divonne-les-Bains',
  telephone: '07 69 31 35 02',
  telephoneHref: 'tel:+33769313502',
  email: 'mickainvest@gmail.com',
  /** Immatriculation au registre spécial des agents commerciaux (RSAC) : numéro SIREN. */
  rsacNumero: '830 175 881',
  /** Greffe d'immatriculation. */
  rsacGreffe: 'Bourg-en-Bresse',
  /** SIRET de l'établissement. */
  siret: '830 175 881 00036',
  /**
   * Titulaire de la carte professionnelle pour le compte duquel il exerce.
   * Source : https://www.iadfrance.fr/mentions-legales (relevé le 17/12/2026). null = aucune habilitation.
   */
  mandant: {
    raisonSociale: 'I@D France',
    adresse: 'SAS au capital de 100 000 €, RCS Melun 503 676 421, 1 allée de la Ferme de Varâtre, Immeuble Carré Haussmann III, 77127 Lieusaint',
    carteNumero: 'CPI 7702 2018 000 028 002',
    carteCci: "Chambre de commerce et d'industrie de Seine-et-Marne",
    garantieFinanciere: '110 000 € (sans manipulation de fonds), CEGC, 59 avenue Pierre Mendès-France, 75013 Paris',
    assuranceRcp: 'GENERALI IARD n° AN260587/14973, 89 rue Taitbout, 75009 Paris',
    baremeUrl: 'https://www.iadfrance.fr/bareme_honoraires_iad.pdf',
    mediateur: 'AVENIR CONSO, 197 boulevard Saint-Germain, 75007 Paris, www.avenir-conso.com',
  } as Mandant | null,
  /** Fiche officielle de Mickaël chez iad France. */
  ficheIad: 'https://www.iadfrance.fr/conseiller-immobilier/mickael.lima-dos-santos',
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
