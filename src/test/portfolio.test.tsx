import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';
import { skillCategories } from '../data/skills';

vi.mock('../services/visitors', () => ({
  recordVisitorOnce: vi.fn().mockResolvedValue(undefined),
  fetchAggregatedVisitors: vi.fn().mockResolvedValue({
    totalVisitors: 128,
    todayVisitors: 4,
    uniqueCountries: 7,
    locations: [
      {
        key: 'AU:-38:145',
        country: 'Australia',
        countryCode: 'AU',
        lat: -38,
        lng: 145,
        count: 95,
        lastVisit: new Date('2026-12-20T00:00:00Z'),
      },
    ],
  }),
}));

vi.mock('leaflet', () => {
  const mapObj = {
    setView: vi.fn().mockReturnThis(),
    remove: vi.fn(),
  };
  const layerObj = {
    addTo: vi.fn().mockReturnThis(),
  };
  const markerObj = {
    addTo: vi.fn().mockReturnThis(),
    bindPopup: vi.fn().mockReturnThis(),
    remove: vi.fn(),
  };
  return {
    default: {
      map: vi.fn(() => mapObj),
      tileLayer: vi.fn(() => layerObj),
      divIcon: vi.fn(() => ({})),
      marker: vi.fn(() => markerObj),
    },
  };
});

const EMOJI_PATTERN = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

describe('Portfolio content, privacy, and UI requirements', () => {
  it('renders the exact required headline, 6 primary nav links, QR code, and visitor stats on Home', async () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Computer Science Graduate | Cloud, Infrastructure & Cyber Security')
    ).toBeInTheDocument();

    const expectedNav = ['Home', 'About', 'Projects', 'Certifications', 'Skills', 'Contact'];
    expectedNav.forEach((label) => {
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0);
    });
    expect(screen.queryByRole('link', { name: 'Blog' })).not.toBeInTheDocument();

    expect(await screen.findByText('128')).toBeInTheDocument();
    expect(screen.getByAltText(/QR code linking to Eunjin Kim/i)).toBeInTheDocument();
    expect(screen.getByText('Hire Me.exe')).toBeInTheDocument();
    expect(screen.getByText('Job search in progress...')).toBeInTheDocument();
    const video = container.querySelector('video');
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', '/assets/hire-me.mp4');
    expect(video?.autoplay).toBe(true);
    expect(video?.loop).toBe(true);
    expect(video?.muted).toBe(true);
    expect(video?.playsInline).toBe(true);
    expect(EMOJI_PATTERN.test(container.textContent || '')).toBe(false);
  });

  it('never exposes residential address or personal phone number on Contact or About', () => {
    for (const route of ['/', '/about', '/contact']) {
      const { container, unmount } = render(
        <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppRoutes />
        </MemoryRouter>
      );

      expect(container.textContent).not.toContain('Altona Meadows');
      expect(container.textContent).not.toContain('3028');
      expect(container.textContent).not.toContain('0437');
      expect(EMOJI_PATTERN.test(container.textContent || '')).toBe(false);
      unmount();
    }
  });

  it('renders experience timeline, education, and communities on About', () => {
    render(
      <MemoryRouter initialEntries={['/about']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/Software Development Intern/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Royal Melbourne Dental Hospital/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Bachelor of Computer Science')).toBeInTheDocument();
    expect(screen.getByText('Diploma of Information Technology')).toBeInTheDocument();
    expect(screen.getByText('Grad Girls – Women 4 STEM')).toBeInTheDocument();
    expect(screen.getByText('Korean Developers Australia')).toBeInTheDocument();
  });

  it('includes all 10 prioritised projects, features HARU Smart Dashboard with GitHub link, and opens project modal', () => {
    const primary = projects.filter((p) => !p.secondary);
    expect(primary.length).toBe(10);

    const haruDashboard = primary.find((p) => p.id === 'haru-smart-dashboard');
    expect(haruDashboard?.title).toBe('HARU Smart Dashboard');
    expect(haruDashboard?.video?.src).toBe('/assets/projects/haru-smart-dashboard-demo.mp4');
    expect(haruDashboard?.links.some((l) => l.href === 'https://github.com/jinyorjin/haru-smart-dashboard')).toBe(true);

    const { container } = render(
      <MemoryRouter initialEntries={['/projects']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(container.querySelector('video[src="/assets/projects/haru-smart-dashboard-demo.mp4"]')).toBeInTheDocument();

    const detailButtons = screen.getAllByRole('button', { name: /View details/i });
    fireEvent.click(detailButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('What I Implemented')).toBeInTheDocument();
    expect(screen.getByText('What I Learned')).toBeInTheDocument();
  });

  it('separates professional certifications from training certificates on Certifications page', () => {
    const professional = certifications.filter((c) => c.group === 'professional');
    const training = certifications.filter((c) => c.group === 'training');

    expect(professional.map((c) => c.name)).toContain('AWS Certified Cloud Practitioner');
    expect(professional.length).toBe(3);
    expect(training.length).toBe(3);

    render(
      <MemoryRouter initialEntries={['/certifications']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Professional Certifications' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Training & Course Certificates' })).toBeInTheDocument();
  });

  it('organises technical skills into all 9 required categories without percentage bars', () => {
    expect(skillCategories.map((c) => c.title)).toEqual([
      'Cloud Computing',
      'Identity and Access Management',
      'Cyber Security',
      'Infrastructure and Networking',
      'DevOps and Infrastructure as Code',
      'Programming',
      'Databases',
      'Operating Systems and IT Support',
      'Development Tools',
    ]);

    const { container } = render(
      <MemoryRouter initialEntries={['/skills']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(container.textContent).not.toMatch(/\d+%/);
  });

  it('guards visitor recording on localhost and preview deployments while allowing production', async () => {
    const actual = await vi.importActual<typeof import('../services/visitors')>('../services/visitors');
    expect(actual.shouldRecordVisitor('localhost')).toBe(false);
    expect(actual.shouldRecordVisitor('127.0.0.1')).toBe(false);
    expect(actual.shouldRecordVisitor('qr-portfolio-git-dev-jinyorjin.vercel.app')).toBe(false);
    expect(actual.shouldRecordVisitor('qr-portfolio.vercel.app')).toBe(true);
  });
});
