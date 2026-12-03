import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { OpeningWordmarkIntro } from './components/OpeningWordmarkIntro';
import { FooterSection } from './components/FooterSection';
import { VideoPrewarmer } from './components/VideoPrewarmer';
import { HomePage } from './pages/HomePage';
import { PROJECTS } from './data/studioData';
import type { PageRoute, ProjectItem } from './types';

const loadAboutPage = () => import('./pages/AboutPage');
const loadPortfolioPage = () => import('./pages/PortfolioPage');
const loadProjectDetailPage = () => import('./pages/ProjectDetailPage');
const loadContactPage = () => import('./pages/ContactPage');
const loadNavigationDrawer = () => import('./components/NavigationDrawer');

const AboutPage = lazy(() => loadAboutPage().then((m) => ({ default: m.AboutPage })));
const PortfolioPage = lazy(() =>
  loadPortfolioPage().then((m) => ({ default: m.PortfolioPage }))
);
const ProjectDetailPage = lazy(() =>
  loadProjectDetailPage().then((m) => ({ default: m.ProjectDetailPage }))
);
const ContactPage = lazy(() => loadContactPage().then((m) => ({ default: m.ContactPage })));
const NavigationDrawer = lazy(() =>
  loadNavigationDrawer().then((m) => ({ default: m.NavigationDrawer }))
);

interface ParsedLocation {
  page: PageRoute;
  projectSlug: string | null;
}

function parseLocation(pathname: string): ParsedLocation {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return { page: 'about', projectSlug: null };
  if (clean === '/portfolio') return { page: 'portfolio', projectSlug: null };
  if (clean === '/contact') return { page: 'contact', projectSlug: null };
  if (clean.startsWith('/portfolio/')) {
    const slug = clean.replace('/portfolio/', '');
    if (PROJECTS.some((p) => p.slug === slug)) {
      return { page: 'project', projectSlug: slug };
    }
    return { page: 'portfolio', projectSlug: null };
  }
  return { page: 'home', projectSlug: null };
}

function pathnameFor(page: PageRoute, projectSlug: string | null = null): string {
  switch (page) {
    case 'about':
      return '/about';
    case 'portfolio':
      return '/portfolio';
    case 'project':
      return projectSlug ? `/portfolio/${projectSlug}` : '/portfolio';
    case 'contact':
      return '/contact';
    default:
      return '/';
  }
}

export function App() {
  const [locationState, setLocationState] = useState<ParsedLocation>(() =>
    parseLocation(window.location.pathname)
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightFrame, setIsLightFrame] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isIntroActive, setIsIntroActive] = useState(() => {
    const initial = parseLocation(window.location.pathname);
    return initial.page === 'home' && window.scrollY < 40;
  });

  const handleIntroComplete = useCallback(() => {
    setIsIntroActive(false);
  }, []);

  useEffect(() => {
    const prefetchSecondaryRoutes = () => {
      void loadAboutPage();
      void loadPortfolioPage();
      void loadProjectDetailPage();
      void loadContactPage();
      void loadNavigationDrawer();
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(prefetchSecondaryRoutes, { timeout: 2200 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(prefetchSecondaryRoutes, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrolled = window.scrollY > 40;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
      if (scrolled) {
        setIsIntroActive((prev) => (prev ? false : prev));
      }
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseLocation(window.location.pathname));
      setIsLightFrame(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavigate = (page: PageRoute) => {
    setIsMenuOpen(false);
    setIsIntroActive(false);
    const nextPath = pathnameFor(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setLocationState({ page, projectSlug: null });
    setIsLightFrame(false);
    setIsHeroPlaying(true);
    window.scrollTo(0, 0);
  };

  const handleSelectProject = (project: ProjectItem) => {
    setIsMenuOpen(false);
    setIsIntroActive(false);
    const nextPath = pathnameFor('project', project.slug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setLocationState({ page: 'project', projectSlug: project.slug });
    setIsLightFrame(false);
    setIsHeroPlaying(true);
    window.scrollTo(0, 0);
  };

  const activeProject =
    locationState.page === 'project'
      ? PROJECTS.find((p) => p.slug === locationState.projectSlug) ?? PROJECTS[0]
      : null;

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#161412]">
      <HeaderNav
        activePage={locationState.page}
        isScrolled={isScrolled}
        isLightFrame={isLightFrame}
        isMuted={isMuted}
        isHeroPlaying={isHeroPlaying}
        isMenuOpen={isMenuOpen}
        isIntroActive={isIntroActive}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleHeroPlay={() => setIsHeroPlaying((prev) => !prev)}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      {isIntroActive && locationState.page === 'home' && (
        <OpeningWordmarkIntro onComplete={handleIntroComplete} />
      )}

      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#F5F1EB]" />}>
          {locationState.page === 'home' && (
            <HomePage
              isMuted={isMuted}
              isHeroPlaying={isHeroPlaying}
              onLightFrameChange={setIsLightFrame}
              onNavigate={handleNavigate}
              onSelectProject={handleSelectProject}
            />
          )}
          {locationState.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {locationState.page === 'portfolio' && (
            <PortfolioPage
              onNavigate={handleNavigate}
              onSelectProject={handleSelectProject}
            />
          )}
          {locationState.page === 'project' && activeProject && (
            <ProjectDetailPage
              key={activeProject.id}
              project={activeProject}
              onNavigate={handleNavigate}
              onSelectProject={handleSelectProject}
            />
          )}
          {locationState.page === 'contact' && (
            <ContactPage
              isMuted={isMuted}
              isHeroPlaying={isHeroPlaying}
              onNavigate={handleNavigate}
            />
          )}
        </Suspense>
      </main>

      <FooterSection
        activePage={locationState.page}
        onNavigate={handleNavigate}
        onSelectProject={handleSelectProject}
      />

      {isMenuOpen && (
        <Suspense fallback={null}>
          <NavigationDrawer
            isOpen={isMenuOpen}
            activePage={locationState.page}
            onClose={() => setIsMenuOpen(false)}
            onNavigate={handleNavigate}
          />
        </Suspense>
      )}

      <VideoPrewarmer activePage={locationState.page} />
    </div>
  );
}

export default App;
