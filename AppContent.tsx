import React, { useEffect, useRef, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation, AnimatePresence, m } from 'framer-motion';
import { SEO } from './components/SEO';
import { GOOGLE_REVIEWS_COUNT } from './constants';

// domAnimation importé en sync : le loader async cassait le SSG
// (LazyMotion suspendait le rendu, fallback HomePage sur toutes les routes).
// Trade-off : +~25KB dans le bundle initial vs SSG fonctionnel.
import { Navbar } from './components/Navbar';
import { MandatSignature, MandatExclusif } from './components/Mandats';
import { About } from './components/About';
import { NosBiens } from './components/NosBiens';
import { NosBiensDetail } from './components/NosBiensDetail';
import { PAGES_BIENS_VISIBLES } from './components/biensData';
import { ACTIVITE_SUSPENDUE } from './components/transition';
import { IDENTITE } from './components/identiteLegale';
import { TransitionBanner, TransitionPage } from './components/TransitionNotice';
import { Partners } from './components/Partners';
import { Blog } from './components/Blog';
import { BlogPostPage } from './components/BlogPostPage';
import { ContactPage } from './components/ContactPage';
import { Estimation } from './components/Contact';
import { CommuneEstimationPage } from './components/CommuneEstimationPage';
import { PrixImmobilierPage } from './components/PrixImmobilierPage';
import { PrixImmobilierPaysDeGex } from './components/PrixImmobilierPaysDeGex';
import { FrontalierCommunePage } from './components/FrontalierCommunePage';
import { MentionsLegales } from './components/MentionsLegales';
import { PolitiqueConfidentialite } from './components/PolitiqueConfidentialite';
import { NotFound } from './components/NotFound';
import { Preloader } from './components/Preloader';
// Refonte accueil « Oakline » — voir ref/oakline-reconstruction.md
import { HeroShowcase } from './components/oakline/HeroShowcase';
import { FeaturedProperties } from './components/oakline/FeaturedProperties';
import { AboutTeaser } from './components/oakline/AboutTeaser';
import { TestimonialsShowcase } from './components/oakline/TestimonialsShowcase';
import { NeighborhoodsGrid } from './components/oakline/NeighborhoodsGrid';
import { PortalsParallax } from './components/oakline/PortalsParallax';
import { InsightsTeaser } from './components/oakline/InsightsTeaser';
import { CtaContact } from './components/oakline/CtaContact';
import { FaqAccordion } from './components/oakline/FaqAccordion';
import { SiteFooter } from './components/oakline/SiteFooter';
import { FooterReveal } from './components/FooterReveal';
import { WhatsAppButton } from './components/oakline/WhatsAppButton';
import { CookieConsent } from './components/CookieConsent';

const HOMEPAGE_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Mickaël Lima — Immobilier Pays de Gex',
    url: 'https://mickael-lima.immo/',
    inLanguage: 'fr-FR',
    publisher: { '@type': 'Person', name: 'Mickaël Lima' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Mickaël Lima',
    logo: 'https://mickael-lima.immo/images/mickael-lima-logo.png',
    image: 'https://mickael-lima.immo/images/pool-cta-final.jpg',
    description:
      'Agent commercial immobilier du réseau iad France, basé à Divonne-les-Bains, dans le Pays de Gex : estimation gratuite, mise en valeur professionnelle et stratégie de vente adaptée à chaque bien.',
    url: 'https://mickael-lima.immo',
    telephone: '+33769313502',
    email: 'mickainvest@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '328 Rue des Fontanettes',
      addressLocality: 'Divonne-les-Bains',
      postalCode: '01220',
      addressRegion: 'Ain',
      addressCountry: 'FR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 46.3578, longitude: 6.1425 },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Pays de Gex' },
      { '@type': 'AdministrativeArea', name: 'Ain' },
      { '@type': 'City', name: 'Divonne-les-Bains' },
      { '@type': 'City', name: 'Ferney-Voltaire' },
      { '@type': 'City', name: 'Saint-Genis-Pouilly' },
      { '@type': 'City', name: 'Gex' },
      { '@type': 'City', name: 'Prévessin-Moëns' },
      { '@type': 'City', name: 'Cessy' },
      { '@type': 'City', name: 'Ornex' },
      { '@type': 'City', name: 'Thoiry' },
      { '@type': 'City', name: 'Crozet' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services Immobiliers',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Vente Immobilière' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Estimation Gratuite' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mandat Exclusif' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mandat Signature' } },
      ],
    },
    employee: {
      '@type': 'Person',
      name: 'Mickaël Lima Dos Santos',
      jobTitle: 'Agent commercial immobilier',
      description: "Plus de 8 ans d'expérience en promotion immobilière et prospection foncière dans le Pays de Gex",
      telephone: '+33769313502',
      email: 'mickainvest@gmail.com',
    },
    priceRange: '€€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Virement bancaire, Chèque',
    sameAs: [
      'https://www.linkedin.com/in/mickael-lima-dos-santos-97137419b/',
      'https://www.instagram.com/mickael_limadossantos/',
      'https://share.google/fvsAyaT6pI2059MZF',
      'https://www.facebook.com/profile.php?id=61560497586921',
      IDENTITE.ficheIad,
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mickaël Lima',
    jobTitle: 'Agent commercial immobilier',
    knowsAbout: [
      'Immobilier Pays de Gex',
      'Marché frontalier franco-suisse',
      'Estimation immobilière',
      'Immobilier CERN expatriés',
      'Immobilier de prestige',
    ],
    affiliation: { '@type': 'Organization', name: 'iad France', url: 'https://www.iadfrance.fr/' },
    sameAs: ['https://www.linkedin.com/in/mickael-lima-dos-santos-97137419b/', 'https://www.instagram.com/mickael_limadossantos/', IDENTITE.ficheIad],
  },
];

const HomePage: React.FC = () => (
  <>
    <SEO
      title="Immobilier Divonne-les-Bains et Pays de Gex | Mickaël Lima"
      description="Agent commercial immobilier iad France à Divonne-les-Bains : estimation gratuite et vente de maisons et appartements dans le Pays de Gex. 33 avis Google, 5/5."
      canonical="/"
      schema={HOMEPAGE_SCHEMA}
    />
    {/* Ordre Oakline — cf. ref/oakline-reconstruction.md §4 */}
    <HeroShowcase />
    <AboutTeaser />
    <TestimonialsShowcase />
    <FeaturedProperties />
    <NeighborhoodsGrid />
    {!ACTIVITE_SUSPENDUE && <PortalsParallax />}
    <InsightsTeaser />
    {ACTIVITE_SUSPENDUE ? <TransitionBanner /> : <CtaContact />}
    {!ACTIVITE_SUSPENDUE && <FaqAccordion />}
  </>
);

export const AppContent: React.FC = () => {
  const location = useLocation();
  // Route réellement affichée (l'ancienne page reste montée pendant sa sortie)
  const [displayedPath, setDisplayedPath] = useState(location.pathname);
  // Pas d'animation d'entrée du wrapper au tout premier rendu (SSG visible immédiatement),
  // mais on n'utilise PAS initial={false} sur AnimatePresence : cela neutraliserait les
  // animations initial/whileInView de toutes les pages au premier chargement.
  const isFirstRoute = useRef(true);
  useEffect(() => { isFirstRoute.current = false; }, []);

  return (
  <LazyMotion features={domAnimation}>
    <Preloader />
    <WhatsAppButton />
    <CookieConsent />
    <div className="viewport-bottom-blur" aria-hidden="true" />
    <Navbar />
    <div className="isolate font-sans text-textMain antialiased flex flex-col min-h-screen">
      <main data-page-content className="relative z-10 flex-grow bg-white">
        {/* Transition douce entre les routes : sortie en fondu pur (pas de translation,
            les surfaces backdrop-blur ré-échantillonneraient à chaque frame), entrée
            fondu + léger glissement. Scroll remis en haut quand l'ancienne page est partie. */}
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
            setDisplayedPath(location.pathname);
          }}
        >
        <m.div
          key={location.pathname}
          initial={isFirstRoute.current ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/mandat-signature" element={ACTIVITE_SUSPENDUE ? <TransitionPage canonical="/mandat-signature" title="Mandat Signature" /> : <MandatSignature />} />
          <Route path="/mandat-exclusif" element={ACTIVITE_SUSPENDUE ? <TransitionPage canonical="/mandat-exclusif" title="Mandat Exclusif" /> : <MandatExclusif />} />
          <Route path="/nos-biens" element={PAGES_BIENS_VISIBLES ? <NosBiens /> : <Navigate to="/" replace />} />
          <Route path="/nos-biens/:slug" element={PAGES_BIENS_VISIBLES ? <NosBiensDetail /> : <Navigate to="/" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/partenaires" element={<Partners />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/estimation" element={ACTIVITE_SUSPENDUE ? <TransitionPage canonical="/estimation" title="Estimation immobilière" /> : <Estimation />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="/:commune/estimation-immobiliere" element={<CommuneEstimationPage />} />
          <Route path="/prix-immobilier/pays-de-gex" element={<PrixImmobilierPaysDeGex />} />
          <Route path="/prix-immobilier/:commune" element={<PrixImmobilierPage />} />
          <Route path="/frontalier/:commune" element={<FrontalierCommunePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </m.div>
        </AnimatePresence>
      </main>
      <FooterReveal><SiteFooter /></FooterReveal>
    </div>
  </LazyMotion>
  );
};
