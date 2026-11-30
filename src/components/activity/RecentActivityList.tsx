import {IconGitCommit, IconGitBranch} from '@tabler/icons-react';
import {formatRelativeDate} from '../../services/githubService';
import type {EnrichedRepository, GitHubEventRaw} from '../../types/portfolio';
import styles from './RecentActivityList.module.scss';

interface RecentActivityListProps {
  events: GitHubEventRaw[];
  repositories: EnrichedRepository[];
}

export function RecentActivityList({
  events,
  repositories,
}: RecentActivityListProps) {
  const recentPushes = [...repositories]
    .sort(
      (a, b) =>
        new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className={styles.panel}>
      <div className={styles.heading}>Recent GitHub Activity</div>

      <div className={styles.list}>
        {events.slice(0, 3).map((ev) => (
          <div key={ev.id} className={styles.row}>
            <div className={styles.left}>
              <IconGitBranch size={15} className={styles.icon} />
              <div>
                <span style={{color: 'var(--text-secondary)'}}>
                  {ev.type.replace('Event', '')} on{' '}
                </span>
                <a
                  href={`https://github.com/${ev.repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoName}
                >
                  {ev.repo.name}
                </a>
              </div>
            </div>
            <span className={styles.date}>
              {formatRelativeDate(ev.created_at)}
            </span>
          </div>
        ))}

        {recentPushes.map((repo) => (
          <div key={`push-${repo.id}`} className={styles.row}>
            <div className={styles.left}>
              <IconGitCommit size={15} className={styles.icon} />
              <div>
                <span style={{color: 'var(--text-secondary)'}}>
                  Updated repository{' '}
                </span>
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoName}
                >
                  {repo.fullName}
                </a>
                {repo.language ? (
                  <span style={{color: 'var(--text-muted)'}}>
                    {' '}
                    · {repo.language}
                  </span>
                ) : null}
              </div>
            </div>
            <span className={styles.date}>
              {formatRelativeDate(repo.pushedAt)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
