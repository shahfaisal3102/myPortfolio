import {localRepoOverrides} from '../data/projects';
import type {
  EnrichedRepository,
  GitHubEventRaw,
  GitHubRepoRaw,
  GitHubUserProfile,
} from '../types/portfolio';

const GITHUB_USER = 'shahfaisal3102';
const API_BASE = 'https://api.github.com';

const LANGUAGE_COLOR_MAP: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  CSS: '#563D7C',
  HTML: '#E34C26',
};

export function getLanguageColor(language: string | null): string {
  if (!language) {
    return '#8B949E';
  }
  return LANGUAGE_COLOR_MAP[language] ?? '#CF9A1E';
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function enrichRepository(raw: GitHubRepoRaw): EnrichedRepository {
  const override = localRepoOverrides[raw.name];

  const description =
    raw.description?.trim() ||
    override?.description ||
    'Public repository under shahfaisal3102. Add a custom description in src/data/projects.ts.';

  const descriptionSource = raw.description?.trim() ? 'github' : 'curated';

  const technologies =
    override?.technologies && override.technologies.length > 0
      ? override.technologies
      : [raw.language, ...raw.topics].filter((t): t is string => Boolean(t));

  const categories = override?.categories ?? inferCategories(raw);

  return {
    id: raw.id,
    name: raw.name,
    fullName: raw.full_name,
    htmlUrl: raw.html_url,
    homepageUrl:
      raw.homepage && raw.homepage.trim().length > 0
        ? raw.homepage.trim()
        : null,
    description,
    descriptionSource,
    language: raw.language,
    topics: raw.topics ?? [],
    categories,
    technologies,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    createdAt: raw.created_at,
    pinned: override?.pinned ?? false,
    highlights: override?.highlights,
    architectureNotes: override?.architectureNotes,
  };
}

function inferCategories(
  raw: GitHubRepoRaw
): EnrichedRepository['categories'] {
  const lower = raw.name.toLowerCase();
  if (
    lower.includes('fraud') ||
    lower.includes('churn') ||
    lower.includes('disease') ||
    lower.includes('recommendation')
  ) {
    return ['Machine Learning'];
  }
  if (
    lower.includes('sales') ||
    lower.includes('netflix') ||
    lower.includes('time-series')
  ) {
    return ['Data Analytics'];
  }
  if (lower.includes('frappe') || lower.includes('library')) {
    return ['Backend', 'Full Stack'];
  }
  if (
    lower.includes('project-management') ||
    lower.includes('ecommerce') ||
    lower.includes('student')
  ) {
    return ['Full Stack'];
  }
  if (
    raw.language === 'TypeScript' ||
    raw.language === 'JavaScript' ||
    raw.language === 'CSS'
  ) {
    return ['Frontend'];
  }
  return ['Full Stack'];
}

export async function fetchGitHubProfile(): Promise<GitHubUserProfile> {
  const response = await fetch(`${API_BASE}/users/${GITHUB_USER}`);
  if (!response.ok) {
    throw new Error(`GitHub profile request failed (${response.status})`);
  }
  const data = await response.json();
  return {
    login: data.login,
    name: data.name || 'Shah Faisal Khan',
    avatarUrl: data.avatar_url,
    bio: data.bio,
    location: data.location,
    publicRepos: data.public_repos ?? 0,
    followers: data.followers ?? 0,
    following: data.following ?? 0,
    htmlUrl: data.html_url,
  };
}

export async function fetchGitHubRepositories(): Promise<EnrichedRepository[]> {
  const response = await fetch(
    `${API_BASE}/users/${GITHUB_USER}/repos?per_page=100&sort=updated`
  );
  if (!response.ok) {
    throw new Error(`GitHub repositories request failed (${response.status})`);
  }
  const rawList: GitHubRepoRaw[] = await response.json();
  return rawList.map(enrichRepository);
}

export async function fetchGitHubPublicEvents(): Promise<GitHubEventRaw[]> {
  const response = await fetch(
    `${API_BASE}/users/${GITHUB_USER}/events/public?per_page=30`
  );
  if (!response.ok) {
    throw new Error(`GitHub activity request failed (${response.status})`);
  }
  const events = await response.json();
  return Array.isArray(events) ? events : [];
}
