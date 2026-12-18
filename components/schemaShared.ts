/**
 * Blocs de balisage Schema.org partagés entre les pages.
 * L'agent (ProfessionalService) doit toujours porter son adresse : Google l'exige
 * pour un établissement local, sinon le balisage est signalé en erreur.
 */

export const SITE_URL = 'https://mickael-lima.immo';
export const LOGO_URL = `${SITE_URL}/images/mickael-lima-logo.png`;
export const DEFAULT_IMAGE_URL = `${SITE_URL}/images/pool-cta-final.jpg`;

export const AGENT_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '328 Rue des Fontanettes',
  addressLocality: 'Divonne-les-Bains',
  postalCode: '01220',
  addressRegion: 'Ain',
  addressCountry: 'FR',
} as const;

/** Agent, version courte, pour les champs provider / about. */
export const AGENT_REF = {
  '@type': 'ProfessionalService',
  name: 'Mickaël Lima',
  url: `${SITE_URL}/`,
  telephone: '+33769313502',
  image: DEFAULT_IMAGE_URL,
  address: AGENT_ADDRESS,
} as const;

/** Une ville desservie : les champs d'adresse vont dans address, pas sur City. */
export const cityPlace = (name: string, postalCode: string) => ({
  '@type': 'City',
  name,
  address: { '@type': 'PostalAddress', postalCode, addressRegion: 'Ain', addressCountry: 'FR' },
});

/** Balisage Article des guides (pages prix et frontaliers), avec auteur réel et dates. */
export const guideArticle = (opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: opts.headline,
  description: opts.description,
  inLanguage: 'fr-FR',
  datePublished: opts.datePublished,
  dateModified: opts.dateModified,
  image: DEFAULT_IMAGE_URL,
  author: {
    '@type': 'Person',
    name: 'Mickaël Lima Dos Santos',
    url: `${SITE_URL}/about/`,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Mickaël Lima',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${opts.path}` },
});

/** Date de la dernière révision des guides prix et frontaliers. */
export const GUIDES_DATE_MODIFIED = '2026-12-18';
