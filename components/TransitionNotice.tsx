import { TRANSITION_TEXTE, TRANSITION_TITRE } from './transition';
import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { SEO } from './SEO';
import { PillButton, SectionLabel } from './oakline/primitives';

/** Coordonnées : seul moyen de contact laissé pendant la transition (pas de formulaire). */
const Coordonnees: React.FC<{ tone?: 'light' | 'dark' }> = ({ tone = 'light' }) => {
  const color = tone === 'light' ? 'text-white hover:text-white/70' : 'text-[#011d41] hover:text-[#011d41]/70';
  const ring = tone === 'light' ? 'border-white/25 bg-white/10' : 'border-[#011d41]/15 bg-[#011d41]/5';
  return (
    <div className="mt-8 flex flex-col gap-4 text-sm sm:flex-row sm:gap-8">
      <a href="tel:+33769313502" className={`inline-flex items-center gap-3 font-semibold transition-colors ${color}`}>
        <span className={`flex h-10 w-10 items-center justify-center rounded-full border ${ring}`}>
          <Phone size={16} aria-hidden="true" />
        </span>
        07 69 31 35 02
      </a>
      <a href="mailto:mickainvest@gmail.com" className={`inline-flex items-center gap-3 font-semibold transition-colors ${color}`}>
        <span className={`flex h-10 w-10 items-center justify-center rounded-full border ${ring}`}>
          <Mail size={16} aria-hidden="true" />
        </span>
        mickainvest@gmail.com
      </a>
    </div>
  );
};

/** Bandeau à la place d'un formulaire ou d'un appel à l'estimation. */
export const TransitionBanner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <section className={`bg-[#011d41] py-20 text-white md:py-24 ${className}`}>
    <div className="container mx-auto max-w-3xl px-6">
      <SectionLabel tone="light">Information</SectionLabel>
      <h2 className="mt-6 font-serif text-3xl leading-tight tracking-tight md:text-5xl">{TRANSITION_TITRE}</h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{TRANSITION_TEXTE}</p>
      <Coordonnees />
    </div>
  </section>
);

/** Encadré compact (dans une colonne, à la place d'un formulaire). */
export const TransitionCard: React.FC = () => (
  <div className="rounded-2xl border border-[#ebebeb] bg-white p-8 text-[#011d41] md:p-10">
    <h3 className="font-serif text-2xl">{TRANSITION_TITRE}</h3>
    <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">{TRANSITION_TEXTE}</p>
    <Coordonnees tone="dark" />
  </div>
);

/** Page entière qui remplace /estimation/ et les pages mandats pendant la transition. */
export const TransitionPage: React.FC<{ canonical: string; title: string }> = ({ canonical, title }) => (
  <>
    <SEO
      title={`${title} : ${TRANSITION_TITRE.toLowerCase()} | Mickaël Lima`}
      description={TRANSITION_TEXTE}
      canonical={canonical}
    />
    <section className="bg-[#011d41] pb-24 pt-40 text-white md:pb-32 md:pt-48">
      <div className="container mx-auto max-w-3xl px-6">
        <SectionLabel tone="light">{title}</SectionLabel>
        <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl">{TRANSITION_TITRE}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{TRANSITION_TEXTE}</p>
        <Coordonnees />
        <div className="mt-10 flex flex-wrap gap-3">
          <PillButton to="/" variant="light" arrow>Retour à l'accueil</PillButton>
          <PillButton to="/prix-immobilier/pays-de-gex/" variant="ghost">Prix de l'immobilier</PillButton>
        </div>
      </div>
    </section>
  </>
);
