import {useCallback, useEffect, useState} from 'react';
import {MantineProvider} from '@mantine/core';
import {NotFoundPage} from './components/common/NotFoundPage';
import {Footer} from './components/layout/Footer';
import {TopNavbar} from './components/layout/TopNavbar';
import {WorkspaceShell} from './components/layout/WorkspaceShell';
import {CommandSearchModal} from './components/navigation/CommandSearchModal';
import {ProfileSidebar} from './components/profile/ProfileSidebar';
import {RepoDetailModal} from './components/repositories/RepoDetailModal';
import {useGithubData} from './hooks/useGithubData';
import {useLenis} from './hooks/useLenis';
import {useThemeMode} from './hooks/useThemeMode';
import {ScrollTrigger, prefersReducedMotion} from './lib/gsap';
import {AboutPage} from './pages/About/AboutPage';
import {ExperiencePage} from './pages/Experience/ExperiencePage';
import {OverviewPage} from './pages/Overview/OverviewPage';
import {RepositoriesPage} from './pages/Repositories/RepositoriesPage';
import {SkillsPage} from './pages/Skills/SkillsPage';
import {mantineTheme} from './styles/theme';
import type {EnrichedRepository, WorkspaceTab} from './types/portfolio';

const VALID_TABS: WorkspaceTab[] = [
  'overview',
  'repositories',
  'experience',
  'skills',
  'about',
];

function getInitialRouteState(): {tab: WorkspaceTab; isNotFound: boolean} {
  if (typeof window === 'undefined') {
    return {tab: 'overview', isNotFound: false};
  }

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname !== '/' && pathname !== '/index.html') {
    const slug = pathname.slice(1).toLowerCase() as WorkspaceTab;
    if (VALID_TABS.includes(slug)) {
      return {tab: slug, isNotFound: false};
    }
    return {tab: 'overview', isNotFound: true};
  }

  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash && VALID_TABS.includes(hash as WorkspaceTab)) {
    return {tab: hash as WorkspaceTab, isNotFound: false};
  }

  return {tab: 'overview', isNotFound: false};
}

export default function App() {
  const initialRoute = getInitialRouteState();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialRoute.tab);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.isNotFound);
  const [selectedRepo, setSelectedRepo] = useState<EnrichedRepository | null>(
    null
  );
  const [searchOpened, setSearchOpened] = useState(false);

  const {theme, toggleTheme} = useThemeMode();
  const github = useGithubData();
  useLenis();

  const handleSelectTab = useCallback((tab: WorkspaceTab) => {
    setIsNotFound(false);
    setActiveTab(tab);

    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/') {
        window.history.replaceState(null, '', `/#${tab}`);
      } else {
        window.history.replaceState(null, '', `#${tab}`);
      }
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [activeTab, isNotFound]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpened((prev) => !prev);
        return;
      }

      if (!isTyping && e.key === '/') {
        e.preventDefault();
        setSearchOpened(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const repoCount = github.profile?.publicRepos ?? github.repositories.length;

  return (
    <MantineProvider theme={mantineTheme} forceColorScheme={theme}>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--bg-main)',
          color: 'var(--text-primary)',
        }}
      >
        <TopNavbar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          repoCount={repoCount}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpened(true)}
        />

        {isNotFound ? (
          <NotFoundPage
            onReturnHome={() => {
              if (typeof window !== 'undefined') {
                window.history.replaceState(null, '', '/');
              }
              handleSelectTab('overview');
            }}
          />
        ) : (
          <WorkspaceShell
            sidebar={
              <ProfileSidebar profile={github.profile} repoCount={repoCount} />
            }
          >
            {activeTab === 'overview' ? (
              <OverviewPage
                repositories={github.repositories}
                events={github.events}
                loading={github.loading}
                onSelectRepo={setSelectedRepo}
                onNavigateTab={handleSelectTab}
              />
            ) : null}

            {activeTab === 'repositories' ? (
              <RepositoriesPage
                repositories={github.repositories}
                loading={github.loading}
                error={github.error}
                onRefresh={github.refetch}
                onSelectRepo={setSelectedRepo}
              />
            ) : null}

            {activeTab === 'experience' ? <ExperiencePage /> : null}

            {activeTab === 'skills' ? <SkillsPage /> : null}

            {activeTab === 'about' ? <AboutPage /> : null}
          </WorkspaceShell>
        )}

        <Footer activeTab={activeTab} onSelectTab={handleSelectTab} />

        <CommandSearchModal
          opened={searchOpened}
          onClose={() => setSearchOpened(false)}
          repositories={github.repositories}
          onSelectRepo={setSelectedRepo}
          onNavigateTab={handleSelectTab}
        />

        <RepoDetailModal
          repo={selectedRepo}
          onClose={() => setSelectedRepo(null)}
        />
      </div>
    </MantineProvider>
  );
}
