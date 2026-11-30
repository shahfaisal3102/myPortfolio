import {useCallback, useEffect, useState} from 'react';
import {fallbackPinnedRepos} from '../data/projects';
import {
  fetchGitHubProfile,
  fetchGitHubPublicEvents,
  fetchGitHubRepositories,
} from '../services/githubService';
import type {
  EnrichedRepository,
  GitHubEventRaw,
  GitHubUserProfile,
} from '../types/portfolio';

export interface GitHubDataState {
  profile: GitHubUserProfile | null;
  repositories: EnrichedRepository[];
  events: GitHubEventRaw[];
  loading: boolean;
  error: string | null;
  usingFallback: boolean;
  refetch: () => void;
}

export function useGithubData(): GitHubDataState {
  const [profile, setProfile] = useState<GitHubUserProfile | null>(null);
  const [repositories, setRepositories] = useState<EnrichedRepository[]>([]);
  const [events, setEvents] = useState<GitHubEventRaw[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState<boolean>(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    setUsingFallback(false);

    try {
      const [userRes, reposRes, eventsRes] = await Promise.allSettled([
        fetchGitHubProfile(),
        fetchGitHubRepositories(),
        fetchGitHubPublicEvents(),
      ]);

      if (userRes.status === 'fulfilled') {
        setProfile(userRes.value);
      }

      if (reposRes.status === 'fulfilled') {
        setRepositories(reposRes.value);
      } else {
        setRepositories(fallbackPinnedRepos);
        setUsingFallback(true);
        setError(
          'Unable to reach GitHub REST API right now. Showing cached pinned repositories.'
        );
      }

      if (eventsRes.status === 'fulfilled') {
        setEvents(eventsRes.value);
      } else {
        setEvents([]);
      }
    } catch {
      setRepositories(fallbackPinnedRepos);
      setUsingFallback(true);
      setError('Unable to fetch GitHub data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return {
    profile,
    repositories,
    events,
    loading,
    error,
    usingFallback,
    refetch: loadData,
  };
}
