import type { ImageAsset, Project } from '@/types/content';
import { projectImage } from './projectImages';

interface ProjectImages {
  image: ImageAsset;
  gallery: ImageAsset[];
}

/**
 * Loads a project's numbered artwork in file order and picks the chosen cover
 * for cards. Case-study galleries keep the file order; the card cover does not
 * get promoted. Counts match the optimized files in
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
    gallery: images,
  };
}

const swedenEmbassy = projectImages('sweden-embassy', 12, 1);
const habeshaEqub = projectImages('habesha-equb', 6, 3);
const andeMomma = projectImages('ande-momma', 8);
const dtpShipping = projectImages('dtp-shipping-solutions', 9, 6);
const esx = projectImages('esx', 10, 8);
const esdros = projectImages('esdros-schools', 23, 18);
const fetanTicket = projectImages('fetan-ticket', 9, 8);
const hayaZetegn = projectImages('haya-zetegn', 18, 15);
const whensIftar = projectImages('whens-iftar', 5);
const minnovation = projectImages('minnovation', 10, 8);
const nisirMotivation = projectImages('nisir-motivation', 8);

/**
 * My Works brand grid and case-study source. Case-study copy comes from
 * `resources/contents.md` and is rendered on each project's details page.
 */
export const worksProjects: Project[] = [
  {
    id: 'sweden-embassy',
    title: 'Sweden–Ethiopia: 80 Years',
    href: '/works/sweden-embassy',
    category: 'Celebrating 80 Years of Diplomatic Relations',
    credit: 'Natnael Fikreyesus',
    ...swedenEmbassy,
    description: [
      'A visual identity project celebrating 80 years of diplomatic relations between Ethiopia and Sweden, initiated through a design competition organized by the Embassy of Sweden in Ethiopia.',
      "Selected as the winning entry from over 1,000 submissions, I developed the celebration's visual identity, including the logo, color palette, and promotional materials. My work also included designing flyers and other communication materials to support the anniversary celebrations.",
    ],
  },
  {
    id: 'habesha-equb',
    title: 'Habesha Equb',
    href: '/works/habesha-equb',
    category: 'Brand Identity Development & Guidelines',
    credit: 'Natnael Fikreyesus',
    ...habeshaEqub,
    description: [
      "Habesha Equb brings Ethiopia's longstanding tradition of community-based saving into the digital age. Rooted in values of trust, unity, and collective progress, the brand combines cultural heritage with modern technology to create a more organized, transparent, and accessible Equb experience.",
      "I developed the complete brand identity and guidelines, covering the brand positioning, logo system and usage, color palette and hierarchy, typography, and supporting visual patterns. The guidelines also established consistent applications across corporate stationery, including business cards, letterheads, envelopes, stamps, and ID cards, as well as promotional materials, special prints, and the website's visual direction.",
    ],
  },
  {
    id: 'ande-momma',
    title: 'AndE Mamma',
    href: '/works/ande-momma',
    category: 'Brand Collateral & Promotional Materials',
    credit: 'Natnael Fikreyesus',
    ...andeMomma,
    description: [
      'AndE Mamma is an eco-social business organization dedicated to empowering economically disadvantaged mothers across Africa while promoting environmental sustainability. Guided by the values of empowerment, care, and life-giving community support, the organization works to create lasting social and environmental impact.',
      "My contributions focused on developing the brand's communication and promotional materials, including a product catalogue, business cards, flyers, ID cards, roll-up banners, product tags, and thank-you cards. These materials helped maintain a consistent visual identity across the organization's communication and promotional activities.",
    ],
  },
  {
    id: 'esdros-schools',
    title: 'Esdros Education & Trading',
    href: '/works/esdros-schools',
    category: 'Comprehensive Brand Strategy Development',
    credit: 'HayaSebat Marketing & Branding PLC',
    ...esdros,
    description: [
      'A comprehensive brand strategy project for Esdros Construction Trade and Industry S.C. and its subsidiary, Abune Gorgorios Schools.',
      'As the Brand Strategist, I led a team of designers throughout the project, from brand research and stakeholder assessments to strategy development, visual identity direction, and the delivery of the final brand guidelines.',
      'The project also extended into practical implementation, ensuring brand consistency across communication materials, service touchpoints, the school-wide experience, and organizational culture.',
    ],
  },
  {
    id: 'haya-zetegn',
    title: 'Haya Zetegn Business Group',
    href: '/works/haya-zetegn',
    category: 'Brand Building & Implementation',
    credit: 'HayaSebat Marketing & Branding PLC',
    ...hayaZetegn,
    description: [
      'A brand building and implementation project aimed at establishing a consistent and cohesive brand identity for Haya Zetegn Business Group.',
      'As the Graphic Designer, I translated the brand direction into practical visual applications across the organization. My contributions included brand architecture, visual layouts, and color applications, alongside corporate stationery, ID cards, business cards, brochures, staff uniforms, signage, vehicle branding, website visuals, and other promotional materials.',
    ],
  },
  {
    id: 'minnovation',
    title: 'Minnovation',
    href: '/works/minnovation',
    category: 'Brand Identity Exploration',
    credit: 'Natnael Fikreyesus',
    ...minnovation,
    description: [
      'Minnovation is a technology-driven company focused on developing innovative solutions across diverse fields, including hardware, software, AI, and digital systems. Its approach is rooted in curiosity, continuous exploration, and the belief that technology can create meaningful impact.',
      'This project explores a visual identity direction for Minnovation, translating its focus on innovation and technology into a cohesive brand expression. The work includes logo design, color palette development, and supporting visual patterns.',
    ],
  },
  {
    id: 'esx',
    title: 'Ethiopian Securities Exchange',
    href: '/works/esx',
    category: 'Brand Identity Exploration',
    credit: 'Natnael Fikreyesus',
    ...esx,
    description: [
      "The Ethiopian Securities Exchange (ESX) is Ethiopia's first organized securities exchange, established to develop the country's capital market by connecting businesses seeking investment with investors seeking opportunities. It aims to promote a transparent, accessible, and well-functioning investment environment.",
      "This project explores a visual identity direction for ESX, translating its role in advancing Ethiopia's financial markets into a cohesive brand expression. The work includes logo design, color palette development, and supporting visual patterns.",
    ],
  },
  {
    id: 'fetan-ticket',
    title: 'Fetan Ticket',
    href: '/works/fetan-ticket',
    category: 'Brand Identity Development',
    credit: 'Natnael Fikreyesus',
    ...fetanTicket,
    description: [
      'Fetan Ticket is a travel booking company specializing in convenient and user-friendly flight and bus reservation services. The brand is built around speed, reliability, and making travel bookings easier for customers.',
      'The project also includes color palette development and supporting visual elements to establish a cohesive brand identity.',
    ],
  },
  {
    id: 'whens-iftar',
    title: "When's Iftar",
    href: '/works/whens-iftar',
    category: 'Brand Identity Exploration',
    credit: 'Natnael Fikreyesus',
    ...whensIftar,
    description: [
      "When's Iftar is a prayer and Ramadan reminder app based in Turkey, designed to help users stay connected to their daily prayers and Ramadan routines. The app provides accurate prayer and Iftar time notifications, customizable reminders, Quranic verses, a Qibla compass, and community features to enhance the Ramadan experience.",
      "This project explores a visual identity direction for When's Iftar, translating its focus on faith, connection, and the spirit of Ramadan into a cohesive brand expression. The work includes logo design, color palette development, and supporting visual patterns.",
    ],
  },
  {
    id: 'nisir-motivation',
    title: 'Nisir Motivation',
    href: '/works/nisir-motivation',
    category: 'Brand Identity & Motion Design',
    credit: 'Natnael Fikreyesus',
    ...nisirMotivation,
    description: [
      'Nisir Motivation is a YouTube channel dedicated to inspiring personal growth and positive transformation through motivational content. Built around the belief that a shift in mindset can lead to meaningful change, the channel encourages individuals to overcome challenges, embrace new perspectives, and pursue a more purposeful life.',
      "This project explores a visual identity that reflects the channel's message of motivation, growth, and transformation. The work includes logo design, color palette development, supporting visual patterns, and a custom logo animation to bring the identity to life.",
    ],
  },
  {
    id: 'dtp-shipping-solutions',
    title: 'DTP Shipping Solutions',
    href: '/works/dtp-shipping-solutions',
    category: 'Brand Identity Exploration',
    credit: 'Natnael Fikreyesus',
    ...dtpShipping,
    description: [
      'DTP Shipping Solutions is a conceptual logistics and shipping brand envisioned to provide reliable transportation and cargo solutions. The brand is built around efficiency, connectivity, and the movement of goods across markets.',
      'This project explores a visual identity direction for the company, translating its focus on reliability and logistics into a cohesive brand expression. The work includes logo design, color palette development, and supporting visual patterns.',
    ],
  },
];

/**
 * Homepage portfolio highlight. Cards link to their own case study; the first
 * six projects are shown, and the "More" button links to the Works index.
 */
export const homeProjects: Project[] = worksProjects.slice(0, 6);
