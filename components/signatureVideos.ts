export interface SignatureVideo {
  id: string;
  /** Vide : pas de film, le visuel (poster) est affiché seul. */
  src: string;
  poster: string;
  title: string;
  location: string;
}

// Films d'origine retirés le 02/12/2026 : visuel neutre au logo Mickaël Lima.
export const SIGNATURE_VIDEOS: SignatureVideo[] = [
  {
    id: 'mickael-lima',
    src: '',
    poster: '/images/placeholder-mickael-lima.webp',
    title: 'Les volumes, la lumière, l’atmosphère',
    location: 'Pays de Gex',
  },
];
