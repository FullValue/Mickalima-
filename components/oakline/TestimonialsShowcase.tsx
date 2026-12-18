import React from 'react';
import { Star } from 'lucide-react';
import { GOOGLE_REVIEWS_COUNT } from '../../constants';
import { PillButton, Reveal, SectionHeader } from './primitives';
import { useMarqueeScroll } from './useMarqueeScroll';

/**
 * Avis clients : photo pleine largeur avec note agrégée Google (5,0/5,
 * nombre d’avis vérifié sur la fiche Google) puis slider autoplay des cartes d'avis: défilement
 * lent droite→gauche, pause au survol, fondu doux sur les bords.
 * Avis tirés de la fiche Google Business, texte repris tel que publié.
 */

export const GOOGLE_REVIEWS_URL = 'https://share.google/fvsAyaT6pI2059MZF';

interface Testimonial {
  quote: string;
  name: string;
  context: string;
  /** Note donnée sur Google (sur 5). */
  rating: number;
}

/**
 * Les 33 avis de la fiche Google « Mickaël Lima - Agent immobilier », relevés le 18/12/2026,
 * texte repris tel que publié (y compris les mentions de L'agence Immo, avec l'accord de
 * l'utilisateur). Les plus récents d'abord. À compléter quand de nouveaux avis arrivent,
 * en mettant aussi à jour GOOGLE_REVIEWS_COUNT (constants.ts).
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Un grand merci à Mickael pour son accompagnement attentif et sa disponibilité tout au long de la vente. Son sérieux a vraiment fait la différence.",
    name: "magna sequeira",
    context: "Vente immobilière",
    rating: 5,
  },
  {
    quote: "Très bonne expérience avec Mr lima , une estimation précise de mon appartement, après une visite et une prise de renseignements minutieuse.",
    name: "Aude Tanguy",
    context: "Estimation d’un appartement",
    rating: 5,
  },
  {
    quote: "Très bonne expérience avec Mickaël pour l'achat de notre appartement à Ferney-Voltaire. Toujours disponible et réactif, il a assuré un suivi régulier du dossier et a su anticiper les délais. Arrangeant pour les visites, il a géré le lien avec la propriétaire jusqu'au bout. Sérieux, humain et vraiment impliqué : je recommande sans hésiter. Merci Mickaël ! :)",
    name: "Enes GULSEVEN",
    context: "Achat d’un appartement",
    rating: 5,
  },
  {
    quote: "Excellent et très pro. La vidéo affichée sur l'annonce était très réussie et les photos aussi qui ont bien mis en valeur l'appartement. Monsieur Lima m'a bien donné ses conseils pour la vente notamment en ce qui concerne le prix de vente et l'appartement a trouvé acquéreur en un mois! Je suis également très satisfaite de son service pendant et après la vente...Nous devons encore fêter cela avec les acquéreurs qui sont eux aussi très satisfaits. Bravo, je recommande.",
    name: "C B",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Following visits from various agencies we chose Mickael and l'agence immo to market and sell our house. This was successfully achieved and we appreciated their service. Many thanks.",
    name: "Andrew Christian",
    context: "Vente d’une maison",
    rating: 4,
  },
  {
    quote: "Nous recommandons Mickael les yeux fermés !\n\nDu début à la fin de la vente de notre maison, il a été extrêmement réactif, disponible et toujours présent à chaque étape. Son implication a été remarquable : il nous a accompagnés jusqu’à la signature avec beaucoup de professionnalisme et de sérieux.\n\nAu-delà de ses compétences, Mickael est une personne humble, à l’écoute de ses clients et qui ne cherche jamais à se mettre en avant. Il inspire confiance, donne de bons conseils et trouve toujours des solutions lorsque des imprévus se présentent.\n\nMerci pour ton accompagnement, ton efficacité et ton investissement. Si vous recherchez un agent immobilier compétent, humain et engagé, nous vous recommandons Mickael sans la moindre hésitation !",
    name: "Anissa Merras",
    context: "Vente d’une maison",
    rating: 5,
  },
  {
    quote: "Merci mille fois à Mickaël de nous avoir accompagnées pour l'achat d'un appartement pour notre maman. Toujours dispo en cas de besoin, à l'écoute du début à la fin, réactif, et surtout il ne met aucune pression (contrairement à d'autres) ... bref, un vrai bonheur d'avoir fait cette acquisition avec lui !\nJe ne manquerai pas de vous recontacter le jour où nous aurons à nouveau besoin d'un agent immobilier !\nMerci encore pour tout !",
    name: "Laetitia Le Goulias",
    context: "Achat d’un appartement",
    rating: 5,
  },
  {
    quote: "Nous avons confié la vente de notre appartement à Cessy à Mickael Lima de L’Agence Immo. Mickael a été d’une grande réactivité du début à la fin, toujours à l’écoute de nos attentes et de nos questions. Ce qui fait vraiment la différence avec lui, c’est la prise en charge complète du projet : il a géré l’ensemble des rendez-vous de diagnostics et s’est occupé de caler tous les rendez-vous à notre place. Ça nous a enlevé une énorme charge mentale et beaucoup de stress dans un moment où on avait déjà mille choses à gérer. Il a suivi notre projet de très près, on s’est sentis accompagnés et en confiance à chaque étape. On recommande sans hésiter.",
    name: "Gnaroum N",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Lorsque j'ai voulu vendre mon appartement je me suis dit pourquoi passer par un agent immobilier ? Je peux gérer ça moi même et économiser de l'argent puis un amis m'a chaudement recommandé Mickaël et je n'ai vraiment eu aucun regret ben au contraire en faisant appel à lui.\nUne estimation adaptée au prix du marché, un super shooting photo pour mettre en valeur le bien, un très bon intermédiaire dans la négociation avec les acheteurs et accompagnement de grande qualité jusqu'à la signature de l'acte authentique.\nBref je vous recommande vivement Mickaël si vous désirez être bien accompagné dans la vente de votre bien immobilier.",
    name: "emmanuel vigeant",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Mickaël nous a accompagné de la première visite jusqu'à la signature finale de notre achat immobilier. Très professionnel, à l'écoute, attentif au moindre détail : nous ne pouvions sincèrement pas trouver meilleur agent. Mickaël a été extrêmement efficace depuis le premier jour : proactif sur l'ensemble des formalités à effectuer, résolvant tous les petits problèmes, toujours disponible pour des conseils très pertinents : un sans faute! Du fond du coeur, merci pour tout.",
    name: "Hugo R",
    context: "Achat immobilier",
    rating: 5,
  },
  {
    quote: "Un grand merci à Mickael pour l’accompagnement tout au long de la vente de notre appartement. Il s’est montré disponible, réactif et nous a apporté de très bons conseils pendant ces mois, avec une vente rapide et efficace. Nous recommandons sans hésiter.",
    name: "Oceane Laquay",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Mickael nous a accompagné tout le long de notre achat d’appartement, il s’est toujours rendu disponible et s’est toujours renseigné sur toutes nos questions, à été très bienveillant avec nous et très honnête. On voit qu’il aime son métier ! A recommander sans hésitation !",
    name: "Carina Fritz",
    context: "Achat d’un appartement",
    rating: 5,
  },
  {
    quote: "Michaël a été pour nous, super professionnel. Réactif, attentif, avenant, impliqué et agréable, je vous recommande vivement de travailler avec lui!",
    name: "Alex Workouts",
    context: "Accompagnement immobilier",
    rating: 5,
  },
  {
    quote: "Super service présent du début à la fin pour la vente de mon bien immobilier à l’écoute et compréhensif je le recommande vivement",
    name: "Flavien Pladys",
    context: "Vente immobilière",
    rating: 5,
  },
  {
    quote: "Professionnel du début jusqu'à la fin du procès !\nMerci Mickaël !",
    name: "De Bœuf",
    context: "Accompagnement immobilier",
    rating: 5,
  },
  {
    quote: "Excellente expérience avec Mickael. Il a géré la vente de notre maison avec un grand professionnalisme : estimation juste, communication fluide, conseils pertinents et un suivi irréprochable. Grâce à son implication, la vente s’est faite très rapidement et en toute sérénité. Je recommande sans hésiter !",
    name: "Dylan Areias",
    context: "Vente d’une maison",
    rating: 5,
  },
  {
    quote: "Nous avons eu la chance d’être accompagnés par Mickael pour notre achat immobilier, et nous ne pouvions pas espérer mieux ! Du début à la fin, tout a été géré avec un suivi exemplaire, une communication fluide et au-delà de nos attentes. Toujours disponible, réactif et prêt à rendre service, il a su rendre ce projet simple et serein. Nous sommes pleinement satisfaits et recommandons vivement ses services !\nEncore merci !",
    name: "Flo",
    context: "Achat immobilier",
    rating: 5,
  },
  {
    quote: "Je recommande vivement Mickael LIMA Professionnel, réactif et à l'écoute, il a su m'accompagner à chaque étape de mon projet immobilier. Grâce à ses conseils avisés et son excellent suivi, j’ai pu acheter mon bien rapidement et en toute confiance. Un vrai plaisir de travailler avec un agent aussi impliqué!",
    name: "Laranjeira Vanessa",
    context: "Achat immobilier",
    rating: 5,
  },
  {
    quote: "Je remercie Mickael de l’agence pour son accompagnement exceptionnel.\nIl est très bien équipé en matériel photo et vidéo, ce qui a permis de mettre en valeur notre appartement dans les règles de l’art. Le suivi a été sérieux, professionnel et rassurant du début à la fin.\nNous recommandons vivement ses services !",
    name: "Julien D",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Un grand merci à Michael Lima Dos Santos de l’agence IMMO pour son excellent travail dans la vente de mon appartement. 🔑\nIl a été super réactif, toujours disponible, et s’est montré très professionnel du début à la fin. La vente a été gérée d’une main de maître, avec un vrai souci de qualité et d’efficacité. 👌\nJe suis vraiment reconnaissant pour cette prestation impeccable – je recommande vivement ses services ! 🙌",
    name: "Geoffroy Romain",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "J’ai été accompagné par Mickaël Lima pour la vente de mon bien, et je tiens à souligner la qualité de son accompagnement du début à la fin.\nIl connaît parfaitement son métier, sait être clair, transparent et très disponible. Son sérieux, sa réactivité et son énergie font vraiment la différence.\nOn sent qu’il prend chaque projet à cœur, qu’il est à l’écoute et qu’il sait conseiller sans jamais forcer.\nC’est rassurant d’avoir quelqu’un de fiable et investi à ses côtés pour une étape aussi importante.\nJe le recommande les yeux fermés.",
    name: "Salside Squadra",
    context: "Vente immobilière",
    rating: 5,
  },
  {
    quote: "Je remercie Mickael Lima pour son engagement dès avant la signature du mandat et tout au long de la commercialisation de notre maison. J’ai apprécié ses retours réguliers, son sérieux et son professionnalisme. Je le recommande sans hésiter.",
    name: "Laurent Fine",
    context: "Vente d’une maison",
    rating: 5,
  },
  {
    quote: "Nous avons eu le plaisir de traiter avec Mickaël pour l’acquisition des murs d’un local commercial dont il avait la vente en charge. Nous recommandons vivement ses services pour sa réactivité et son professionnalisme. Merci encore pour cette transaction qui s’est déroulée rapidement!",
    name: "Roxane Melon",
    context: "Acquisition d’un local commercial",
    rating: 5,
  },
  {
    quote: "Mickaël de L'agence Immo est très à l'écoute et a su comprendre nos attentes concernant la vente de notre appartement. On ressent qu'il n'est pas la pour prendre un mandat a la va vite.\nTransparence, Réactif, Professionnel\n\nJe recommande vivement cet agent immobilier",
    name: "Gexplosif_01",
    context: "Vente d’un appartement",
    rating: 5,
  },
  {
    quote: "Excellent accompagnement de Mickael du début à la fin. Disponible, réactif, attentif et toujours très professionnel. Un vrai soutien avant, pendant et après la vente. Je recommande vivement !",
    name: "lamia hdidi",
    context: "Vente immobilière",
    rating: 5,
  },
  {
    quote: "Très belle collaboration avec Mickael qui est un professionnel très précis. Sa compétence est en rapport avec son expérience. Je recommande vivement tant pour l'acquisition que la vente de votre bien :)",
    name: "Axel EBRARD",
    context: "Achat et vente",
    rating: 5,
  },
  {
    quote: "Grand merci à Mickael pour son travail et le soutien qu'il nous a apporté dans notre vente. Chaleureux, honnête et pleins de ressources, on est bien content d'être tombé sur lui.",
    name: "Alex Lima",
    context: "Vente immobilière",
    rating: 5,
  },
  {
    quote: "It was a pleasure working with Mr. Mikaël Lima. He was always helpful with every aspect of the process, very professional, and everything went smoothly from start to finish. I highly recommend him!\n\nThank you!",
    name: "Kristina Annamukhamedova",
    context: "Accompagnement immobilier",
    rating: 5,
  },
  {
    quote: "Un grand merci à Mickaël Lima pour sont travail lors de l'estimation de mon bien. Il a été efficace et très professionnel. Je recommande vivement.",
    name: "Veronique",
    context: "Estimation d’un bien",
    rating: 5,
  },
  {
    quote: "Mr Lima est une personne très professionnel et à l’écoute de ces clients. Je recommande ces services. Il s’aura vous déniché le bien que vous cherchez. Fort de son expérience étant dans la region du pays de gex depuis plus de 20 ans.",
    name: "mickael reynaud",
    context: "Recherche d’un bien",
    rating: 5,
  },
  {
    quote: "Merci à Mickael Lima pour la vente de mon appartement et l’accompagnement sur l’achat de ma nouvelle maison. Je recommande à 300% suivi,conseil,écoute rien à redire du début à la fin.",
    name: "PREDAZz Xbox-One",
    context: "Vente et achat",
    rating: 5,
  },
  {
    quote: "Une SUPER visite, très professionnel et agréable Mr Mickael Lima\nUne personne de confiance, avec qui, vous avez envie de mener votre projet jusqu' au bout",
    name: "Annick Jacquet",
    context: "Visite d’un bien",
    rating: 5,
  },
  {
    quote: "Un grand merci à Mickael pour son professionnalisme, sa disponibilité et sa réactivité. Toujours à l’écoute. Je recommande à 100 % !",
    name: "mateo",
    context: "Accompagnement immobilier",
    rating: 5,
  },
];

const Stars: React.FC<{ className?: string; rating?: number }> = ({ className = '', rating = 5 }) => (
  <div role="img" aria-label={`Note de ${rating} sur 5`} className={`flex gap-1 ${className}`}>
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} fill={i < rating ? 'currentColor' : 'none'} aria-hidden="true" />
    ))}
  </div>
);

export const TestimonialsShowcase: React.FC = () => {
  const { ref: marquee, copies } = useMarqueeScroll(TESTIMONIALS.length);
  return (
  <section className="bg-white py-24 md:py-32">
    <div className="container mx-auto px-6">
      <SectionHeader
        label="Avis clients"
        title="Ils m'ont confié leur projet"
        subtitle="Vendeurs et acquéreurs du Pays de Gex partagent leur expérience: la confiance se construit transaction après transaction."
      />

      {/* Photo pleine largeur + note agrégée Google */}
      <Reveal className="mt-14 md:mt-16">
        <article className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[28px] md:min-h-[500px]">
          <img
            src="/images/editorial/avis-pays-de-gex.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width="1983"
            height="793"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#011d41]/95 via-[#011d41]/45 to-[#011d41]/10"
          />
          <div className="relative max-w-xl p-8 text-white md:p-12">
            <Stars className="text-white/90" />
            <p className="mt-5 font-serif text-5xl tracking-tight md:text-6xl">
              5,0<span className="text-3xl text-white/70">/5</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
              Sur <span className="font-semibold text-white">{GOOGLE_REVIEWS_COUNT} avis Google</span>: clientèle du Pays de Gex et du bassin genevois.
            </p>
            <PillButton
              href={GOOGLE_REVIEWS_URL}
              external
              variant="light"
              className="mt-7"
            >
              Lire les avis sur Google
            </PillButton>
          </div>
        </article>
      </Reveal>
    </div>

    {/* Slider autoplay des cartes d'avis (fondu sur les bords) */}
    <div
      ref={marquee}
      aria-label="Témoignages clients défilant automatiquement"
      tabIndex={0}
      className="marquee marquee-mask mt-12 overflow-x-auto md:mt-16 [-ms-overflow-style:none] [scrollbar-width:none]"
    >
      <div
        className="marquee-track px-6"
        style={{ '--marquee-duration': '110s' } as React.CSSProperties}
      >
        {Array.from({ length: copies }, () => TESTIMONIALS).flat().map((t, i) => (
          <article
            key={`${t.name}-${i}`}
            aria-hidden={i >= TESTIMONIALS.length || undefined}
            className="mr-5 flex w-[300px] shrink-0 flex-col rounded-[24px] border border-[#ebebeb] bg-[#fafafa] p-7 sm:w-[340px]"
          >
            <p role="img" aria-label={`Note de ${t.rating} sur 5`} className="text-base leading-none tracking-[0.15em] text-[#011d41]">
              {'★'.repeat(t.rating)}<span className="text-[#011d41]/25">{'★'.repeat(5 - t.rating)}</span>
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#011d41]/70">
              Avis Google
            </p>
            <blockquote className="mt-4 flex-1">
              <p className="line-clamp-[8] text-[15px] leading-relaxed text-gray-600" title={t.quote}>« {t.quote} »</p>
            </blockquote>
            <div className="mt-6 border-t border-[#ebebeb] pt-4">
              <p className="font-serif text-base text-[#011d41]">{t.name}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                {t.context}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};
