import { describe, expect, it } from 'vitest';
import { worksProjects } from './projects';

const expectedTitles = [
  'Ande Momma',
  'DTP Shipping Solutions',
  'ESX Ethiopian Securities Exchange',
  'Esdros Education & Training',
  'Fetan Ticket',
  'Haya Zetegn Business Group',
  "When's Iftar",
  'Minnovation',
  'Nisir Motivation',
];

describe('worksProjects', () => {
  it('ships the nine portfolio projects in order', () => {
    expect(worksProjects.map((project) => project.title)).toEqual(expectedTitles);
  });

  it('ships case-study copy for every project', () => {
    for (const project of worksProjects) {
      expect(project.description?.length).toBeGreaterThan(0);

      for (const paragraph of project.description ?? []) {
        expect(paragraph.trim()).not.toBe('');
      }
    }
  });

  it('describes every project’s scope and credit', () => {
    for (const project of worksProjects) {
      expect(project.category?.trim()).not.toBe('');
      expect(project.credit?.trim()).not.toBe('');
    }
  });

  it('resolves artwork for every project gallery', () => {
    for (const project of worksProjects) {
      expect(project.gallery?.length).toBeGreaterThan(0);

      for (const image of project.gallery ?? []) {
        expect(image.src).toContain(`/portfolio/${project.id}/`);
        expect(image.srcSet).toContain(`${image.width}w`);
        expect(image.width).toBeGreaterThan(0);
        expect(image.height).toBeGreaterThan(0);
      }
    }
  });

  it('uses the selected cover artwork for each card', () => {
    const covers = [
      'ande-momma/01.webp',
      'dtp-shipping-solutions/07.webp',
      'esx/10.webp',
      'esdros-schools/21.webp',
      'fetan-ticket/01.webp',
      'haya-zetegn/09.webp',
      'whens-iftar/01.webp',
      'minnovation/10.webp',
      'nisir-motivation/01.webp',
    ];

    expect(worksProjects.map((project) => project.image.src)).toEqual(
      covers.map((cover) => expect.stringContaining(cover)),
    );
  });
});
