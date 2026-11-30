import {
  IconBook,
  IconExternalLink,
  IconGitFork,
  IconStar,
} from '@tabler/icons-react';
import {
  formatRelativeDate,
  getLanguageColor,
} from '../../services/githubService';
import type {EnrichedRepository, RepoViewMode} from '../../types/portfolio';
import styles from './RepoCard.module.scss';

interface RepoCardProps {
  repo: EnrichedRepository;
  viewMode?: RepoViewMode;
  onSelect: (repo: EnrichedRepository) => void;
}

export function RepoCard({
  repo,
  viewMode = 'grid',
  onSelect,
}: RepoCardProps) {
  return (
    <article
      className={`${styles.card} ${viewMode === 'list' ? styles.listRow : ''}`}
      data-repo-card
    >
      <div>
        <div className={styles.topLine}>
          <div className={styles.repoTitleGroup}>
            <IconBook size={15} className={styles.repoIcon} stroke={1.75} />
            <button
              type="button"
              onClick={() => onSelect(repo)}
              className={styles.repoLinkBtn}
              title={repo.name}
            >
              {repo.name}
            </button>
          </div>
          <span className={styles.visibilityTag}>Public</span>
        </div>

        <p className={styles.description} style={{marginTop: '0.5rem'}}>
          {repo.description}
        </p>
      </div>

      <div>
        {repo.technologies.length > 0 ? (
          <div className={styles.techLine} style={{marginBottom: '0.55rem'}}>
            {repo.technologies.slice(0, 5).map((tech, idx) => (
              <span key={tech}>
                {idx > 0 ? (
                  <span className={styles.techSep} aria-hidden="true">
                    ·{' '}
                  </span>
                ) : null}
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        <div className={styles.bottomLine}>
          <div className={styles.metaCluster}>
            {repo.language ? (
              <span className={styles.langItem}>
                <span
                  className={styles.langDot}
                  style={{backgroundColor: getLanguageColor(repo.language)}}
                />
                <span>{repo.language}</span>
              </span>
            ) : null}

            <span className={styles.statItem} title="Stars">
              <IconStar size={13} stroke={1.75} />
              <span>{repo.stars}</span>
            </span>

            {repo.forks > 0 ? (
              <span className={styles.statItem} title="Forks">
                <IconGitFork size={13} stroke={1.75} />
                <span>{repo.forks}</span>
              </span>
            ) : null}

            <span className="tabular-nums" style={{color: 'var(--text-muted)'}}>
              Updated {formatRelativeDate(repo.updatedAt)}
            </span>
          </div>

          <div className={styles.linksCluster}>
            {repo.homepageUrl ? (
              <a
                href={repo.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.extLink}
              >
                <span>Demo</span>
                <IconExternalLink size={12} />
              </a>
            ) : null}

            <a
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.extLink}
            >
              <span>GitHub</span>
              <IconExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
