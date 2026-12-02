import React from 'react';
import { SEO } from './SEO';
import { ACTIVITE_SUSPENDUE } from './transition';
import { IDENTITE, mentionRsac } from './identiteLegale';

const MENTIONS_LEGALES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Mentions légales: Mickaël Lima',
  url: 'https://mickael-lima.immo/mentions-legales/',
  publisher: {
    '@type': 'Person',
    name: 'Mickaël Lima',
    url: 'https://mickael-lima.immo',
  },
};

const H2 = 'text-xl font-bold uppercase tracking-widest text-primary mb-4';
const Item: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <li><strong className="font-semibold">{label} :</strong> {children}</li>
);

export const MentionsLegales: React.FC = () => {
  const rsac = mentionRsac();
  const mandant = IDENTITE.mandant;
  return (
    <>
      <SEO
        title="Mentions légales: Mickaël Lima"
        description="Mentions légales de mickael-lima.immo : éditeur, statut d'agent commercial immobilier, hébergeur, données personnelles."
        canonical="/mentions-legales"
        schema={MENTIONS_LEGALES_SCHEMA}
      />
      <section className="py-16 md:py-24 lg:py-32 bg-[#f7f7f7]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-white rounded-[10px] p-8 md:p-14">
          <h1 className="text-4xl md:text-5xl font-medium text-textMain tracking-tight leading-[1.1] mb-12">
            Mentions légales
          </h1>

          <div className="space-y-10 text-textMain font-light leading-relaxed">
            <section>
              <h2 className={H2}>Éditeur du site</h2>
              <ul className="space-y-1.5 text-base">
                <Item label="Nom">{IDENTITE.nom}</Item>
                <Item label="Qualité">{IDENTITE.qualite} (agent commercial au sens de l'article 4 de la loi n° 70-9 du 2 janvier 1970, dite loi Hoguet)</Item>
                {rsac && <Item label="Immatriculation">{rsac.charAt(0).toUpperCase() + rsac.slice(1)}</Item>}
                {IDENTITE.siren && <Item label="SIREN">{IDENTITE.siren}</Item>}
                <Item label="Adresse">{IDENTITE.adresse}</Item>
                <Item label="Téléphone"><a href={IDENTITE.telephoneHref} className="text-primary hover:underline">{IDENTITE.telephone}</a></Item>
                <Item label="Email"><a href={`mailto:${IDENTITE.email}`} className="text-primary hover:underline">{IDENTITE.email}</a></Item>
              </ul>
            </section>

            <section>
              <h2 className={H2}>Statut et habilitation</h2>
              {mandant ? (
                <>
                  <p className="text-base mb-3">
                    Mickaël Lima n'est pas titulaire de la carte professionnelle. Il exerce en qualité d'agent commercial immobilier, habilité par et pour le compte de :
                  </p>
                  <ul className="space-y-1.5 text-base">
                    <Item label="Titulaire de la carte">{mandant.raisonSociale}, {mandant.adresse}</Item>
                    <Item label="Carte professionnelle">n° {mandant.carteNumero}, « Transactions sur immeubles et fonds de commerce », délivrée par la {mandant.carteCci}</Item>
                    <Item label="Garantie financière">{mandant.garantieFinanciere}</Item>
                    <Item label="Assurance responsabilité civile professionnelle">{mandant.assuranceRcp}</Item>
                    <Item label="Barème des honoraires"><a href={mandant.baremeUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">consulter le barème</a></Item>
                    <Item label="Médiateur de la consommation">{mandant.mediateur}</Item>
                  </ul>
                  <p className="text-base mt-3">Les mandats sont signés au nom et pour le compte du titulaire de la carte professionnelle.</p>
                </>
              ) : (
                <p className="text-base">
                  Mickaël Lima exerce en qualité d'agent commercial immobilier et n'est pas titulaire de la carte professionnelle.
                  {ACTIVITE_SUSPENDUE
                    ? " Il ne propose actuellement aucune prestation de transaction (mandat, estimation en vue d'une vente, démarchage) : sa nouvelle habilitation est en cours. Les mentions du titulaire de la carte professionnelle pour le compte duquel il exercera seront publiées ici à la reprise de l'activité."
                    : ''}
                </p>
              )}
            </section>

            <section>
              <h2 className={H2}>Responsable de la publication</h2>
              <p className="text-base">Mickaël Lima, joignable aux coordonnées ci-dessus.</p>
            </section>

            <section>
              <h2 className={H2}>Hébergeur</h2>
              <ul className="space-y-1.5 text-base">
                <Item label="Société">Vercel, Inc.</Item>
                <Item label="Adresse">340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</Item>
                <Item label="Site"><a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">vercel.com</a></Item>
              </ul>
            </section>

            <section>
              <h2 className={H2}>Propriété intellectuelle</h2>
              <p className="text-base">L'ensemble du contenu présent sur ce site (textes, images, logo, identité visuelle) est protégé par le droit d'auteur. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.</p>
            </section>

            <section>
              <h2 className={H2}>Données personnelles</h2>
              <p className="text-base">Les données personnelles communiquées par email, téléphone ou via les formulaires du site sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni cédées, ni revendues à des tiers. Pour plus d'informations, consultez la <a href="/politique-confidentialite/" className="text-primary hover:underline">politique de confidentialité</a>.</p>
            </section>

            <section>
              <h2 className={H2}>Cookies</h2>
              <p className="text-base">Ce site n'utilise aucun cookie publicitaire. Avec votre accord, donné dans le bandeau affiché à votre première visite, il utilise Google Analytics pour mesurer sa fréquentation. Le détail figure dans la <a href="/politique-confidentialite/" className="text-primary hover:underline">politique de confidentialité</a>.</p>
            </section>
          </div>
          </div>
        </div>
      </section>
    </>
  );
};
