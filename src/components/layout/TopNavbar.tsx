import {useEffect, useRef} from 'react';
import {Burger, Drawer, Stack} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {
  IconBook,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase,
  IconCode,
  IconFolderCode,
  IconMail,
  IconMoon,
  IconSearch,
  IconSun,
  IconTerminal2,
  IconUserCode,
} from '@tabler/icons-react';
import {personalInfo} from '../../data/personal';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import type {ThemeMode, WorkspaceTab} from '../../types/portfolio';
import styles from './TopNavbar.module.scss';

interface TopNavbarProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  repoCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const TABS: {
  id: WorkspaceTab;
  label: string;
  icon: typeof IconBook;
}[] = [
  {id: 'overview', label: 'Overview', icon: IconBook},
  {id: 'repositories', label: 'Repositories', icon: IconFolderCode},
  {id: 'experience', label: 'Experience', icon: IconBriefcase},
  {id: 'skills', label: 'Skills', icon: IconCode},
  {id: 'about', label: 'About', icon: IconUserCode},
];

export function TopNavbar({
  activeTab,
  onSelectTab,
  repoCount,
  theme,
  onToggleTheme,
  onOpenSearch,
}: TopNavbarProps) {
  const [drawerOpened, {toggle: toggleDrawer, close: closeDrawer}] =
    useDisclosure(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!headerRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <header ref={headerRef} className={styles.navbarWrapper}>
        <div className={styles.topRow}>
          <button
            type="button"
            className={styles.brandGroup}
            onClick={() => onSelectTab('overview')}
            aria-label="FAISAL.DEV Overview"
          >
            <span className={styles.brandIcon} aria-hidden="true">
              <IconTerminal2 size={17} stroke={1.85} />
            </span>
            <span className={styles.brandWordmark}>
              FAISAL<span>.DEV</span>
            </span>
          </button>

          <button
            type="button"
            className={styles.searchTrigger}
            onClick={onOpenSearch}
            aria-label="Search projects, skills, technologies"
          >
            <span className={styles.searchLeft}>
              <IconSearch size={15} stroke={1.8} />
              <span>Search projects, skills, technologies...</span>
            </span>
            <kbd className={styles.kbdBadge}>/</kbd>
          </button>

          <div className={styles.actionsGroup}>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.iconAction} ${styles.desktopOnly}`}
              aria-label="GitHub"
              title="GitHub"
            >
              <IconBrandGithub size={17} stroke={1.75} />
            </a>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.iconAction} ${styles.desktopOnly}`}
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <IconBrandLinkedin size={17} stroke={1.75} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className={`${styles.iconAction} ${styles.desktopOnly}`}
              aria-label="Email"
              title={personalInfo.email}
            >
              <IconMail size={17} stroke={1.75} />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              className={styles.iconAction}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
            >
              {theme === 'dark' ? (
                <IconSun size={17} stroke={1.75} />
              ) : (
                <IconMoon size={17} stroke={1.75} />
              )}
            </button>

            <div className={styles.mobileBurger}>
              <Burger
                opened={drawerOpened}
                onClick={toggleDrawer}
                size="sm"
                color="var(--text-primary)"
                aria-label="Open navigation menu"
              />
            </div>
          </div>
        </div>

        <nav className={styles.tabsBar} aria-label="Developer workspace tabs">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`${styles.tabBtn} ${
                  isActive ? styles.tabActive : ''
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={16} stroke={1.75} />
                <span>{tab.label}</span>
                {tab.id === 'repositories' ? (
                  <span className={styles.repoCount}>{repoCount}</span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </header>

      <Drawer
        opened={drawerOpened}
        onClose={closeDrawer}
        position="right"
        size="xs"
        title={
          <span className={styles.brandWordmark}>
            FAISAL<span>.DEV</span>
          </span>
        }
        styles={{
          content: {
            backgroundColor: 'var(--bg-sidebar)',
            color: 'var(--text-primary)',
            borderLeft: '1px solid var(--border-default)',
          },
          header: {
            backgroundColor: 'var(--bg-sidebar)',
            borderBottom: '1px solid var(--border-default)',
          },
          close: {
            color: 'var(--text-primary)',
          },
        }}
      >
        <Stack gap="lg" pt="sm">
          <div className={styles.drawerNavList}>
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(tab.id);
                    closeDrawer();
                  }}
                  className={`${styles.drawerTabBtn} ${
                    isActive ? styles.drawerTabActive : ''
                  }`}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <Icon size={17} />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === 'repositories' ? (
                    <span className={styles.repoCount}>{repoCount}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div
            style={{
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-default)',
              display: 'flex',
              gap: '0.6rem',
            }}
          >
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconAction}
              aria-label="GitHub"
            >
              <IconBrandGithub size={17} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconAction}
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin size={17} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className={styles.iconAction}
              aria-label="Email"
            >
              <IconMail size={17} />
            </a>
          </div>
        </Stack>
      </Drawer>
    </>
  );
}
