import type { NBProperty } from './nosBiensShared';

/** Page « Nos biens » active (menu, pied de page, route). */
export const PAGES_BIENS_VISIBLES: boolean = true;

/**
 * Biens publiés : uniquement ceux dont le mandat est au nom d'iad France.
 * Les biens de L'agence Immo (B2M) ne doivent pas être remis ici : mandats, ventes et photos
 * de l'agence, retirés le 02/12/2026 à sa demande.
 * Sans bien, la page affiche un message d'attente et reste hors de l'index Google ;
 * dès qu'un bien est ajouté, remettre /nos-biens/ et les fiches dans public/sitemap.xml
 * et les fiches dans prerender.mjs.
 */
export const BIENS: NBProperty[] = [];
