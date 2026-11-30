import {useEffect, useMemo, useRef} from 'react';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import type {EnrichedRepository, GitHubEventRaw} from '../../types/portfolio';
import styles from './ActivityGraph.module.scss';

interface ActivityGraphProps {
  repositories: EnrichedRepository[];
  events: GitHubEventRaw[];
}

interface DayCell {
  dateKey: string;
  count: number;
  repos: string[];
}

export function ActivityGraph({repositories, events}: ActivityGraphProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  const {days, activeCount, dateRangeLabel} = useMemo(() => {
    const dayMap = new Map<string, Set<string>>();

    for (const repo of repositories) {
      for (const iso of [repo.createdAt, repo.pushedAt]) {
        if (!iso) {
          continue;
        }
        const key = iso.slice(0, 10);
        if (!dayMap.has(key)) {
          dayMap.set(key, new Set());
        }
        dayMap.get(key)!.add(repo.name);
      }
    }

    for (const ev of events) {
      const key = ev.created_at?.slice(0, 10);
      if (!key) {
        continue;
      }
      if (!dayMap.has(key)) {
        dayMap.set(key, new Set());
      }
      dayMap.get(key)!.add(ev.repo?.name ?? ev.type);
    }

    // Build 52 weeks ending at the most recent repo push date or today
    const latestTimestamp = repositories.reduce((max, r) => {
      const t = new Date(r.pushedAt).getTime();
      return Number.isFinite(t) && t > max ? t : max;
    }, Date.now());

    const endDate = new Date(latestTimestamp);
    const totalDays = 52 * 7;
    const result: DayCell[] = [];
    let totalEvents = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(endDate);
      d.setDate(endDate.getDate() - i);
      const dateKey = d.toISOString().slice(0, 10);
      const set = dayMap.get(dateKey);
      const count = set ? set.size : 0;
      totalEvents += count;
      result.push({
        dateKey,
        count,
        repos: set ? Array.from(set) : [],
      });
    }

    const startLabel = result[0]?.dateKey.slice(0, 7) ?? '';
    const endLabel = result[result.length - 1]?.dateKey.slice(0, 7) ?? '';

    return {
      days: result,
      activeCount: totalEvents,
      dateRangeLabel: `${startLabel} – ${endLabel}`,
    };
  }, [repositories, events]);

  useEffect(() => {
    if (!panelRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(panelRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, panelRef);

    return () => ctx.revert();
  }, []);

  const getCellColor = (count: number): string => {
    if (count === 0) {
      return 'var(--heatmap-0)';
    }
    if (count === 1) {
      return 'var(--heatmap-2)';
    }
    if (count === 2) {
      return 'var(--heatmap-3)';
    }
    return 'var(--heatmap-4)';
  };

  return (
    <div ref={panelRef} className={styles.panel}>
      <div className={styles.headerRow}>
        <span className={styles.title}>
          <span className="tabular-nums">{activeCount}</span> public repository
          push/create events ({dateRangeLabel})
        </span>
        <span className={styles.sourceNote}>
          Derived strictly from GitHub REST API repository timestamps
        </span>
      </div>

      <div className={styles.gridScroll}>
        <div
          className={styles.weeksGrid}
          role="img"
          aria-label="Public repository activity heatmap derived from GitHub REST API dates"
        >
          {days.map((day) => (
            <div
              key={day.dateKey}
              className={styles.cell}
              style={{backgroundColor: getCellColor(day.count)}}
              title={
                day.count > 0
                  ? `${day.dateKey}: ${day.repos.join(', ')}`
                  : `${day.dateKey}: No public repository push recorded`
              }
            />
          ))}
        </div>
      </div>

      <div className={styles.footerRow}>
        <span>
          Note: Unauthenticated REST API exposes repository push/create dates;
          private commits are not fabricated.
        </span>
        <span className={styles.legend}>
          <span>Less</span>
          <span
            className={styles.legendBox}
            style={{backgroundColor: 'var(--heatmap-0)'}}
          />
          <span
            className={styles.legendBox}
            style={{backgroundColor: 'var(--heatmap-2)'}}
          />
          <span
            className={styles.legendBox}
            style={{backgroundColor: 'var(--heatmap-3)'}}
          />
          <span
            className={styles.legendBox}
            style={{backgroundColor: 'var(--heatmap-4)'}}
          />
          <span>More</span>
        </span>
      </div>
    </div>
  );
}
