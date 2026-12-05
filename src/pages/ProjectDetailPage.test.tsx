import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProjectDetail } from '@/components/project/ProjectDetail';
import type { Project } from '@/types/content';
import { ProjectDetailPage } from './ProjectDetailPage';

function renderDetail(slug: string) {
  return render(
    <MemoryRouter initialEntries={[`/works/${slug}`]}>
      <Routes>
        <Route path="/works/:slug" element={<ProjectDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProjectDetailPage', () => {
  it('renders the title, case-study copy, gallery, and next project', () => {
    renderDetail('ande-momma');

    expect(screen.getByRole('heading', { level: 1, name: 'AndE Mamma' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Brand Collateral & Promotional Materials' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/project by:/i)).toHaveTextContent('Natnael Fikreyesus');
    expect(
      screen.getByText(/eco-social business organization dedicated to empowering/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/developing the brand's communication and promotional materials/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/full case study for this project is coming soon/i),
    ).not.toBeInTheDocument();

    const zoomButtons = screen.getAllByRole('button', {
      name: /view ande mamma image \d larger/i,
    });
    expect(zoomButtons).toHaveLength(8);
    expect(screen.getAllByRole('img', { name: /ande mamma brand mockup \d/i })).toHaveLength(8);

    expect(
      screen.getByRole('link', { name: 'Next project: Esdros Education & Trading' }),
    ).toHaveAttribute('href', '/works/esdros-schools');
    expect(document.title).toBe('AndE Mamma — Natnael Fikreyesus');
  });

  it('cycles the next-project link from the last project back to the first', () => {
    renderDetail('dtp-shipping-solutions');

    expect(
      screen.getByRole('link', { name: 'Next project: Sweden–Ethiopia: 80 Years' }),
    ).toHaveAttribute('href', '/works/sweden-embassy');
  });

  it('renders the new Sweden–Ethiopia case study', () => {
    renderDetail('sweden-embassy');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Sweden–Ethiopia: 80 Years' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Celebrating 80 Years of Diplomatic Relations',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/over 1,000 submissions/i)).toBeInTheDocument();
    expect(
      screen.getAllByRole('button', {
        name: /view sweden–ethiopia: 80 years image \d+ larger/i,
      }),
    ).toHaveLength(12);
    expect(screen.getByRole('link', { name: 'Next project: Habesha Equb' })).toHaveAttribute(
      'href',
      '/works/habesha-equb',
    );
  });

  it('shows the not-found page for an unknown slug', () => {
    renderDetail('not-a-project');

    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(document.title).toBe('Page not found — Natnael Fikreyesus');
  });

  it('opens the lightbox, navigates with the keyboard, and restores focus on close', () => {
    renderDetail('ande-momma');

    const firstZoomButton = screen.getAllByRole('button', {
      name: /view ande mamma image \d larger/i,
    })[0];

    if (!firstZoomButton) {
      throw new Error('Expected at least one gallery image button');
    }

    firstZoomButton.focus();
    fireEvent.click(firstZoomButton);

    const dialog = screen.getByRole('dialog', { name: 'AndE Mamma image viewer' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close image viewer' })).toHaveFocus();
    expect(screen.getByText('1 / 8')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowRight' });

    expect(screen.getByText('2 / 8')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(firstZoomButton).toHaveFocus();
  });

  it('shows a fallback when a gallery image fails to load', () => {
    renderDetail('ande-momma');

    const firstImage = screen.getAllByRole('img', { name: /ande mamma brand mockup 1/i })[0];

    if (!firstImage) {
      throw new Error('Expected a gallery image');
    }

    fireEvent.error(firstImage);

    expect(screen.getByText(/this image could not be loaded/i)).toBeInTheDocument();
  });

  it('falls back gracefully when copy, imagery, and a next project are missing', () => {
    const sparseProject: Project = {
      id: 'sparse-project',
      title: 'Sparse Project',
      href: '/works/sparse-project',
      image: {
        src: '/mock.webp',
        srcSet: '/mock.webp 800w',
        width: 1400,
        height: 998,
      },
    };

    render(
      <MemoryRouter>
        <ProjectDetail project={sparseProject} nextProject={null} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Sparse Project' })).toBeInTheDocument();
    expect(
      screen.getByText(/full case study for this project is coming soon/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/project imagery is on its way/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /next project:/i })).not.toBeInTheDocument();
  });
});
