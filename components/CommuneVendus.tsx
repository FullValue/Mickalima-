import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BIENS, PAGES_BIENS_VISIBLES } from './biensData';
import { ListingCard } from './nosBiensShared';

/** Normalise un nom de commune pour comparer « Échenevex » et « echenevex ». */
const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');

interface CommuneVendusProps {
  communeName: string;
  /** Slugs des communes voisines, pour placer leurs biens juste après ceux de la commune. */
  voisines: string[];
}

/**
 * Biens vendus par Mickaël Lima, affichés sur les pages commune :
 * d'abord ceux de la commune, puis ceux des communes voisines, puis les autres.
 * Ces ventes datent d'avant iad France : la mention l'indique toujours.
 */
export const CommuneVendus: React.FC<CommuneVendusProps> = ({ communeName, voisines }) => {
  const vendus = BIENS.filter((b) => b.status === 'Vendu');
  if (!PAGES_BIENS_VISIBLES || vendus.length === 0) return null;

  const rank = (city: string) => {
    if (norm(city) === norm(communeName)) return 0;
    if (voisines.includes(norm(city))) return 1;
    return 2;
  };
  const biens = [...vendus].sort((a, b) => rank(a.city) - rank(b.city)).slice(0, 3);
  const dansLaCommune = vendus.some((b) => rank(b.city) === 0);

  return (
    <section className="py-20 bg-surface border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-6xl">
        <span className="inline-block py-1 px-4 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
          Références
        </span>
        <h2 className="text-4xl md:text-5xl font-medium text-textMain tracking-tight leading-[1.1] mb-4 break-words hyphens-auto">
          {dansLaCommune ? `Biens vendus à ${communeName}` : 'Dernières ventes'}
          <br />
          <span className="font-newsletter italic font-normal">
            {dansLaCommune ? 'et dans le Pays de Gex' : 'dans le Pays de Gex'}
          </span>
        </h2>
        <p className="text-gray-600 font-light text-lg leading-relaxed max-w-2xl mb-12">
          Maisons et appartements vendus par Mickaël Lima avant de rejoindre iad France.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {biens.map((b) => (
            <ListingCard key={b.ref} property={b} fluid />
          ))}
        </div>
        <Link
          to="/nos-biens/"
          className="inline-flex items-center gap-2 mt-10 text-primary font-bold hover:gap-3 transition-all"
        >
          Voir tous les biens <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
};
