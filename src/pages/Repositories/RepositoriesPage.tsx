import {useEffect, useMemo, useRef, useState} from 'react';
import {
  Alert,
  Button,
  Select,
  Skeleton,
  Text,
  TextInput,
} from '@mantine/core';
import {
  IconAlertCircle,
  IconLayoutGrid,
  IconList,
  IconRefresh,
  IconSearch,
} from '@tabler/icons-react';
import {RepoCard} from '../../components/repositories/RepoCard';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import type {
  EnrichedRepository,
  ProjectCategory,
  RepoSortOption,
  RepoViewMode,
} from '../../types/portfolio';
import styles from './RepositoriesPage.module.scss';

interface RepositoriesPageProps {
  repositories: EnrichedRepository[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onSelectRepo: (repo: EnrichedRepository) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full Stack',
  'Frontend',
  'Backend',
  'Data Analytics',
  'Machine Learning',
];

export function RepositoriesPage({
  repositories,
  loading,
  error,
  onRefresh,
  onSelectRepo,
}: RepositoriesPageProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory>('All');
  const [sortBy, setSortBy] = useState<RepoSortOption>('updated');
  const [viewMode, setViewMode] = useState<RepoViewMode>('grid');

  const languageOptions = useMemo(() => {
    const langs = new Set<string>();
    repositories.forEach((r) => {
      if (r.language) {
        langs.add(r.language);
      }
    });
    return ['All', ...Array.from(langs).sort()];
  }, [repositories]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = repositories.filter((repo) => {
      if (
        languageFilter !== 'All' &&
        (repo.language ?? 'Unknown') !== languageFilter
      ) {
        return false;
      }

      if (
        categoryFilter !== 'All' &&
        !repo.categories.includes(categoryFilter)
      ) {
        return false;
      }

      if (!q) {
        return true;
      }

      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        (repo.language ?? '').toLowerCase().includes(q) ||
        repo.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'stars') {
        return b.stars - a.stars || a.name.localeCompare(b.name);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [repositories, search, languageFilter, categoryFilter, sortBy]);

  useEffect(() => {
    if (!listRef.current || loading || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-repo-card]', {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, listRef);

    return () => ctx.revert();
  }, [loading, categoryFilter, languageFilter, sortBy, viewMode]);

  const resetFilters = () => {
    setSearch('');
    setLanguageFilter('All');
    setCategoryFilter('All');
    setSortBy('updated');
  };

  const controlStyles = {
    input: {
      backgroundColor: 'var(--bg-card)',
      borderColor: 'var(--border-default)',
      color: 'var(--text-primary)',
      fontSize: '0.8125rem',
    },
    dropdown: {
      backgroundColor: 'var(--bg-card)',
      borderColor: 'var(--border-default)',
    },
  };

  return (
    <div className={styles.stack}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <TextInput
            placeholder="Find a repository..."
            size="xs"
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            leftSection={<IconSearch size={14} />}
            styles={controlStyles}
          />
        </div>

        <div className={styles.controlsGroup}>
          <Select
            aria-label="Filter by language"
            size="xs"
            w={150}
            value={languageFilter}
            onChange={(val) => setLanguageFilter(val ?? 'All')}
            data={languageOptions}
            styles={controlStyles}
          />

          <Select
            aria-label="Sort repositories"
            size="xs"
            w={165}
            value={sortBy}
            onChange={(val) => setSortBy((val as RepoSortOption) ?? 'updated')}
            data={[
              {value: 'updated', label: 'Sort: Recently updated'},
              {value: 'name', label: 'Sort: Name (A–Z)'},
              {value: 'stars', label: 'Sort: Stars'},
            ]}
            styles={controlStyles}
          />

          <div className={styles.viewToggle} role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`${styles.viewBtn} ${
                viewMode === 'grid' ? styles.active : ''
              }`}
              aria-label="Grid view"
              title="Grid view"
            >
              <IconLayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`${styles.viewBtn} ${
                viewMode === 'list' ? styles.active : ''
              }`}
              aria-label="List view"
              title="List view"
            >
              <IconList size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.categoryRow}>
        <div className={styles.catTabs} role="tablist" aria-label="Category filter">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
              className={`${styles.catBtn} ${
                categoryFilter === cat ? styles.catActive : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.metaSummary}>
          <span className="tabular-nums">
            {filteredRepos.length} of {repositories.length} repositories
          </span>
          <Button
            size="compact-xs"
            variant="subtle"
            onClick={onRefresh}
            leftSection={<IconRefresh size={13} />}
            style={{color: 'var(--text-secondary)'}}
          >
            Sync
          </Button>
        </div>
      </div>

      {error ? (
        <Alert
          icon={<IconAlertCircle size={16} />}
          color="gold"
          variant="light"
          title="GitHub API Notice"
          styles={{
            root: {
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
            },
          }}
        >
          <Text fz="xs" mb={8} style={{color: 'var(--text-secondary)'}}>
            {error}
          </Text>
          <Button size="compact-xs" variant="outline" onClick={onRefresh}>
            Retry GitHub Sync
          </Button>
        </Alert>
      ) : null}

      {loading ? (
        <div className={viewMode === 'grid' ? styles.grid : styles.list}>
          {Array.from({length: 6}).map((_, idx) => (
            <Skeleton key={idx} height={152} radius={6} />
          ))}
        </div>
      ) : filteredRepos.length === 0 ? (
        <div className={styles.stateBox}>
          <Text fw={600} fz="sm" mb={4}>
            No matching repositories
          </Text>
          <Text fz="xs" mb="md" style={{color: 'var(--text-secondary)'}}>
            Try clearing your search query or switching language/category
            filters.
          </Text>
          <Button
            size="xs"
            variant="outline"
            onClick={resetFilters}
            style={{
              borderColor: 'var(--border-default)',
              color: 'var(--text-primary)',
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div
          ref={listRef}
          className={viewMode === 'grid' ? styles.grid : styles.list}
        >
          {filteredRepos.map((repo) => (
            <RepoCard
              key={repo.id}
              repo={repo}
              viewMode={viewMode}
              onSelect={onSelectRepo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
