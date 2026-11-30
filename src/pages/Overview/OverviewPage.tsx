import {useEffect, useMemo, useRef} from 'react';
import {Skeleton} from '@mantine/core';
import {IconFileCode} from '@tabler/icons-react';
import {ActivityGraph} from '../../components/activity/ActivityGraph';
import {RecentActivityList} from '../../components/activity/RecentActivityList';
import {ContactPanel} from '../../components/common/ContactPanel';
import {RepoCard} from '../../components/repositories/RepoCard';
import {personalInfo} from '../../data/personal';
import {fallbackPinnedRepos} from '../../data/projects';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import type {
  EnrichedRepository,
  GitHubEventRaw,
  WorkspaceTab,
} from '../../types/portfolio';
import styles from './OverviewPage.module.scss';

interface OverviewPageProps {
  repositories: EnrichedRepository[];
  events: GitHubEventRaw[];
  loading: boolean;
  onSelectRepo: (repo: EnrichedRepository) => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
}

export function OverviewPage({
  repositories,
  events,
  loading,
  onSelectRepo,
  onNavigateTab,
}: OverviewPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);

  const pinnedRepos = useMemo(() => {
    const pinned = repositories.filter((r) => r.pinned);
    if (pinned.length >= 6) {
      return pinned.slice(0, 6);
    }
    const base = pinned.length > 0 ? pinned : fallbackPinnedRepos;
    return base.slice(0, 6);
  }, [repositories]);

  useEffect(() => {
    if (!pageRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-overview-block]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className={styles.stack}>
      <section className={styles.readmePanel} data-overview-block>
        <div className={styles.readmeHeader}>
          <span className={styles.readmePath}>
            <IconFileCode size={14} style={{color: 'var(--accent-gold)'}} />
            <span>
              {personalInfo.username} / <strong>README.md</strong>
            </span>
          </span>
          <span>Developer Overview</span>
        </div>

        <div className={styles.readmeBody}>
          <h2 className={styles.readmeHeading}>
            {personalInfo.overviewHeading}
          </h2>
          <p className={styles.readmeDesc}>
            {personalInfo.overviewDescription}
          </p>

          <div className={styles.highlightsGrid}>
            {personalInfo.technicalHighlights.map((item) => (
              <div key={item.title} className={styles.highlightBox}>
                <div className={styles.highlightTitle}>{item.title}</div>
                <p className={styles.highlightText}>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-overview-block>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Pinned Repositories</h3>
          <button
            type="button"
            className={styles.viewAllBtn}
            onClick={() => onNavigateTab('repositories')}
          >
            View all {repositories.length} repositories
          </button>
        </div>

        {loading ? (
          <div className={styles.pinnedGrid}>
            {Array.from({length: 6}).map((_, idx) => (
              <Skeleton key={idx} height={148} radius={6} />
            ))}
          </div>
        ) : (
          <div className={styles.pinnedGrid}>
            {pinnedRepos.map((repo) => (
              <RepoCard
                key={repo.id}
                repo={repo}
                viewMode="grid"
                onSelect={onSelectRepo}
              />
            ))}
          </div>
        )}
      </section>

      <div data-overview-block>
        <ActivityGraph repositories={repositories} events={events} />
      </div>

      <div data-overview-block>
        <RecentActivityList events={events} repositories={repositories} />
      </div>

      <div data-overview-block>
        <ContactPanel />
      </div>
    </div>
  );
}
