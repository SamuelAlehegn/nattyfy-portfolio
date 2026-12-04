import { describe, expect, it } from 'vitest';
import { worksProjects } from './projects';

const expectedTitles = [
  'Sweden–Ethiopia: 80 Years',
  'Habesha Equb',
  'AndE Mamma',
  'Esdros Education & Trading',
  'Haya Zetegn Business Group',
  'Minnovation',
  'Ethiopian Securities Exchange',
  'Fetan Ticket',
  "When's Iftar",
  'Nisir Motivation',
  'DTP Shipping Solutions',
];

describe('worksProjects', () => {
  it('ships the eleven portfolio projects in order', () => {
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
      'sweden-embassy/02.webp',
      'habesha-equb/04.webp',
      'ande-momma/01.webp',
      'esdros-schools/19.webp',
      'haya-zetegn/16.webp',
      'minnovation/09.webp',
      'esx/09.webp',
      'fetan-ticket/09.webp',
      'whens-iftar/01.webp',
      'nisir-motivation/01.webp',
      'dtp-shipping-solutions/07.webp',
    ];

    expect(worksProjects.map((project) => project.image.src)).toEqual(
      covers.map((cover) => expect.stringContaining(cover)),
    );
  });

  it('keeps case-study galleries in file-name order', () => {
    for (const project of worksProjects) {
      const expectedGallery = Array.from({ length: project.gallery?.length ?? 0 }, (_, index) =>
        expect.stringContaining(
          `/portfolio/${project.id}/${String(index + 1).padStart(2, '0')}.webp`,
        ),
      );

      expect(project.gallery?.map((image) => image.src)).toEqual(expectedGallery);
    }
  });
});
