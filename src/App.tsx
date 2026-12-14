import { useCallback, useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { OpeningWordmarkIntro } from './components/OpeningWordmarkIntro';
import { NavigationDrawer } from './components/NavigationDrawer';
import { FooterSection } from './components/FooterSection';
import { FloatingSocialBar } from './components/FloatingSocialBar';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { VideoPrewarmer } from './components/VideoPrewarmer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { PROJECTS } from './data/studioData';
import type { PageRoute, ProjectItem } from './types';

interface ParsedLocation {
  page: PageRoute;
  projectSlug: string | null;
}

function parseLocation(pathname: string): ParsedLocation {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return { page: 'about', projectSlug: null };
  if (clean === '/portfolio') return { page: 'portfolio', projectSlug: null };
  if (clean === '/contact') return { page: 'contact', projectSlug: null };
  if (clean === '/privacy-policy' || clean === '/privacy') {
    return { page: 'privacy', projectSlug: null };
  }
  if (clean === '/terms' || clean === '/terms-and-conditions') {
    return { page: 'terms', projectSlug: null };
  }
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
    case 'privacy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    default:
      return '/';
  }
}

export function App() {
  const [locationState, setLocationState] = useState<ParsedLocation>(() =>
    parseLocation(window.location.pathname)
  );
  const [portfolioCategory, setPortfolioCategory] = useState<'ALL' | ProjectItem['category']>('ALL');
  const [scrollToPortfolioArchive, setScrollToPortfolioArchive] = useState(false);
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
    if (page === 'portfolio') {
      setPortfolioCategory('ALL');
      setScrollToPortfolioArchive(false);
    }
    const nextPath = pathnameFor(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setLocationState({ page, projectSlug: null });
    setIsLightFrame(false);
    setIsHeroPlaying(true);
    window.scrollTo(0, 0);
  };

  const handleOpenPortfolioCategory = (category: ProjectItem['category']) => {
    setIsMenuOpen(false);
    setIsIntroActive(false);
    setPortfolioCategory(category);
    setScrollToPortfolioArchive(true);
    const nextPath = pathnameFor('portfolio');
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setLocationState({ page: 'portfolio', projectSlug: null });
    setIsLightFrame(false);
    setIsHeroPlaying(true);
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
        {locationState.page === 'home' && (
          <HomePage
            isMuted={isMuted}
            isHeroPlaying={isHeroPlaying}
            onLightFrameChange={setIsLightFrame}
            onSelectCategory={handleOpenPortfolioCategory}
          />
        )}
        {locationState.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {locationState.page === 'portfolio' && (
          <PortfolioPage
            initialCategory={portfolioCategory}
            scrollToArchiveOnMount={scrollToPortfolioArchive}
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
          />
        )}
        {locationState.page === 'privacy' && (
          <PrivacyPolicyPage onNavigate={handleNavigate} />
        )}
        {locationState.page === 'terms' && (
          <TermsPage onNavigate={handleNavigate} />
        )}
      </main>

      <FooterSection
        activePage={locationState.page}
        onNavigate={handleNavigate}
        onSelectProject={handleSelectProject}
      />

      <NavigationDrawer
        isOpen={isMenuOpen}
        activePage={locationState.page}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <FloatingSocialBar visible={!isMenuOpen} />
      <FloatingWhatsAppButton visible={!isMenuOpen && !isIntroActive} />
      <VideoPrewarmer activePage={locationState.page} />
    </div>
  );
}

export default App;
