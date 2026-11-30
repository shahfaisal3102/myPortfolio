import {useEffect, useRef} from 'react';
import {IconGitCommit} from '@tabler/icons-react';
import {experienceList} from '../../data/experience';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import styles from './ExperiencePage.module.scss';

export function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-exp-entry]', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.headerPanel}>
        <h2 className={styles.heading}>Experience Activity</h2>
        <p className={styles.subtext}>
          Chronological record of engineering roles, data quality training, and
          applied machine learning internships.
        </p>
      </div>

      <div className={styles.activityFeed}>
        {experienceList.map((item) => (
          <div key={item.id} className={styles.entry} data-exp-entry>
            <span className={styles.nodeIcon} aria-hidden="true">
              <IconGitCommit size={14} />
            </span>

            <article className={styles.card}>
              <div className={styles.topRow}>
                <h3 className={styles.role}>{item.role}</h3>
                <span className={styles.period}>{item.period}</span>
              </div>

              <div className={styles.company}>
                {item.company} ·{' '}
                <span style={{color: 'var(--text-secondary)', fontWeight: 400}}>
                  {item.type}
                </span>
              </div>

              <p className={styles.description}>{item.description}</p>

              <div className={styles.tagsRow}>
                {item.tags.map((tag, idx) => (
                  <span key={tag}>
                    {idx > 0 ? (
                      <span className={styles.tagSep} aria-hidden="true">
                        ·{' '}
                      </span>
                    ) : null}
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
