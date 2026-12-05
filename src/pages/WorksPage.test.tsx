import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProjectDetailPage } from './ProjectDetailPage';
import { WorksPage } from './WorksPage';

function renderWorks(initialEntry = '/works') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:slug" element={<ProjectDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('WorksPage', () => {
  it('renders the stacked title and the default All view', () => {
    renderWorks();

    expect(screen.getByRole('heading', { level: 1, name: 'MY WORKS' })).toBeInTheDocument();
    expect(screen.getByText('Some of')).toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((tab) => tab.textContent)).toEqual(['All', 'Brands', 'Logos', 'Social Media']);
    expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'true');

    expect(screen.getByRole('heading', { level: 2, name: 'Brands' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Logos' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Social Media Posts' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /^View project:/ })).toHaveLength(11);
    expect(
      screen.getByRole('link', { name: 'View project: Sweden–Ethiopia: 80 Years' }),
    ).toHaveAttribute('href', '/works/sweden-embassy');
    expect(screen.getByRole('link', { name: 'View project: Habesha Equb' })).toHaveAttribute(
      'href',
      '/works/habesha-equb',
    );
    expect(screen.getByRole('link', { name: 'View project: AndE Mamma' })).toHaveAttribute(
      'href',
      '/works/ande-momma',
    );
    expect(
      screen.getByRole('link', { name: 'View project: DTP Shipping Solutions' }),
    ).toHaveAttribute('href', '/works/dtp-shipping-solutions');
    expect(document.title).toBe('My Works — Natnael Fikreyesus');
  });

  it('filters between the brand and logo grids', () => {
    renderWorks();

    fireEvent.click(screen.getByRole('tab', { name: 'Logos' }));

    expect(screen.getByRole('tab', { name: 'Logos' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { level: 2, name: 'Logos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Brands' })).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /sweden/i })).toBeInTheDocument();
    expect(screen.getAllByRole('img')).toHaveLength(27);

    fireEvent.click(screen.getByRole('tab', { name: 'Brands' }));

    expect(screen.getByRole('heading', { level: 2, name: 'Brands' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /sweden/i })).not.toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /^View project:/ })).toHaveLength(11);
  });

  it('moves the tab selection with the arrow keys', () => {
    renderWorks();

    const allTab = screen.getByRole('tab', { name: 'All' });
    allTab.focus();

    fireEvent.keyDown(allTab, { key: 'ArrowRight' });

    expect(screen.getByRole('tab', { name: 'Brands' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Brands' })).toHaveFocus();

    fireEvent.keyDown(screen.getByRole('tab', { name: 'Brands' }), { key: 'End' });

    expect(screen.getByRole('tab', { name: 'Social Media' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tab', { name: 'Social Media' })).toHaveFocus();
  });

  it('supports linking directly to a filtered view', () => {
    renderWorks('/works?view=logos');

    expect(screen.getByRole('tab', { name: 'Logos' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { level: 2, name: 'Logos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Brands' })).not.toBeInTheDocument();
  });

  it('renders the social media posts grid', () => {
    renderWorks('/works?view=social');

    expect(
      screen.getByRole('heading', { level: 2, name: 'Social Media Posts' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();

    expect(document.querySelectorAll('article')).toHaveLength(15);
    expect(screen.getAllByRole('article')).toHaveLength(15);

    expect(
      screen.getByRole('img', { name: /Ovid Real Estate post with high-rise buildings/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Miawa Spring Water post/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /HayaSebat post reading/i })).toBeInTheDocument();

    expect(screen.getAllByText('FOLLOW')).toHaveLength(15);
    expect(screen.getAllByText('1992 likes')).toHaveLength(15);
    expect(screen.getAllByText('#NICE #cats #fine #lovely #family')).toHaveLength(15);
  });

  it('shows a fallback when social post artwork fails to load', () => {
    renderWorks('/works?view=social');

    fireEvent.error(
      screen.getByRole('img', { name: /Ovid Real Estate post with high-rise buildings/i }),
    );

    expect(screen.getByText('Post artwork unavailable')).toBeInTheDocument();
  });

  it('prioritizes first-row artwork', () => {
    renderWorks('/works?view=social');

    expect(document.querySelectorAll('article[aria-hidden="true"]')).toHaveLength(0);

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(15);

    images.slice(0, 3).forEach((image) => {
      expect(image).toHaveAttribute('loading', 'eager');
      expect(image).toHaveAttribute('fetchpriority', 'high');
    });

    expect(document.querySelectorAll('img[loading="lazy"]')).toHaveLength(12);
  });

  it('navigates from a brand card to its project page', () => {
    renderWorks();

    fireEvent.click(screen.getByRole('link', { name: 'View project: AndE Mamma' }));

    expect(screen.getByRole('heading', { level: 1, name: 'AndE Mamma' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Next project: Esdros Education & Trading' }),
    ).toHaveAttribute('href', '/works/esdros-schools');
  });
});
