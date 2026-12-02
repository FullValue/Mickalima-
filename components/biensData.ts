import type { NBProperty } from './nosBiensShared';

/**
 * Pages « Nos biens » masquées le 02/12/2026 (liens retirés, URL redirigées vers l'accueil).
 * Pour les rétablir : passer à true, puis remettre les routes /nos-biens dans prerender.mjs,
 * public/sitemap.xml, et retirer les redirections /nos-biens de vercel.json et public/_redirects.
 */
export const PAGES_BIENS_VISIBLES = false;

/**
 * Aucun bien publié : biens, fiches et photos retirés du site le 02/12/2026
 * (photos et références appartenant à l'agence).
 */
export const BIENS: NBProperty[] = [];
