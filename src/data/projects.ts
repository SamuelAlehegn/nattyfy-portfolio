import type { ImageAsset, Project } from '@/types/content';
import { projectImage } from './projectImages';

interface ProjectImages {
  image: ImageAsset;
  gallery: ImageAsset[];
}

/**
 * Loads a project's numbered artwork and promotes the chosen cover to the
 * front of the case-study gallery. Counts match the optimized files in
 * `src/assets/images/portfolio/<project>/`.
 */
function projectImages(project: string, count: number, coverIndex = 0): ProjectImages {
  const images = Array.from({ length: count }, (_, index) =>
    projectImage(project, String(index + 1).padStart(2, '0')),
  );
  const cover = images[coverIndex];

  if (!cover) {
    throw new Error(`Project "${project}" has no artwork`);
  }

  return {
    image: cover,
    gallery: [cover, ...images.filter((_, index) => index !== coverIndex)],
  };
}

const andeMomma = projectImages('ande-momma', 8);
const dtpShipping = projectImages('dtp-shipping-solutions', 9, 6);
const esx = projectImages('esx', 10, 9);
const esdros = projectImages('esdros-schools', 23, 20);
const fetanTicket = projectImages('fetan-ticket', 9);
const hayaZetegn = projectImages('haya-zetegn', 18, 8);
const whensIftar = projectImages('whens-iftar', 5);
const minnovation = projectImages('minnovation', 10, 9);
const nisirMotivation = projectImages('nisir-motivation', 8);

/**
 * My Works brand grid and case-study source. Descriptions are intentionally
 * omitted for now so every detail page shows the default "coming soon" copy
 * until the case-study write-ups land.
 */
export const worksProjects: Project[] = [
  {
    id: 'ande-momma',
    title: 'Ande Momma',
    href: '/works/ande-momma',
    ...andeMomma,
  },
  {
    id: 'dtp-shipping-solutions',
    title: 'DTP Shipping Solutions',
    href: '/works/dtp-shipping-solutions',
    ...dtpShipping,
  },
  {
    id: 'esx',
    title: 'ESX Ethiopian Securities Exchange',
    href: '/works/esx',
    ...esx,
  },
  {
    id: 'esdros-schools',
    title: 'Esdros Education & Training',
    href: '/works/esdros-schools',
    ...esdros,
  },
  {
    id: 'fetan-ticket',
    title: 'Fetan Ticket',
    href: '/works/fetan-ticket',
    ...fetanTicket,
  },
  {
    id: 'haya-zetegn',
    title: 'Haya Zetegn Business Group',
    href: '/works/haya-zetegn',
    ...hayaZetegn,
  },
  {
    id: 'whens-iftar',
    title: "When's Iftar",
    href: '/works/whens-iftar',
    ...whensIftar,
  },
  {
    id: 'minnovation',
    title: 'Minnovation',
    href: '/works/minnovation',
    ...minnovation,
  },
  {
    id: 'nisir-motivation',
    title: 'Nisir Motivation',
    href: '/works/nisir-motivation',
    ...nisirMotivation,
  },
];

/**
 * Homepage portfolio highlight. Cards link to the Works index rather than a
 * case study, matching the home-page design; the first six projects are shown.
 */
export const homeProjects: Project[] = worksProjects.slice(0, 6).map(({ id, title, image }) => ({
  id,
  title,
  href: '/works',
  image,
}));
