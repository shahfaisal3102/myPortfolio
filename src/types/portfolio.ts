export type ThemeMode = 'dark' | 'light';

export type WorkspaceTab =
  | 'overview'
  | 'repositories'
  | 'experience'
  | 'skills'
  | 'about';

export type ProjectCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Full Stack'
  | 'Data Analytics'
  | 'Machine Learning';

export type RepoSortOption = 'updated' | 'name' | 'stars';
export type RepoViewMode = 'grid' | 'list';

export interface GitHubUserProfile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
}

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  created_at: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  default_branch: string;
}

export interface GitHubEventRaw {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
  payload?: {
    ref?: string;
    ref_type?: string;
    action?: string;
    commits?: {message: string}[];
  };
}

export interface EnrichedRepository {
  id: number | string;
  name: string;
  fullName: string;
  htmlUrl: string;
  homepageUrl: string | null;
  description: string;
  descriptionSource: 'github' | 'curated';
  language: string | null;
  topics: string[];
  categories: Exclude<ProjectCategory, 'All'>[];
  technologies: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  createdAt: string;
  pinned?: boolean;
  highlights?: string[];
  architectureNotes?: string;
}

export interface PersonalInfo {
  brandName: string;
  username: string;
  fullName: string;
  roleTitle: string;
  shortBio: string;
  location: string;
  currentCompany: string;
  currentDuration: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  existingPortfolioUrl: string;
  avatarFallbackUrl: string;
  resumeUrl: string | null;
  contactFormEndpoint: string | null;
  overviewHeading: string;
  overviewDescription: string;
  technicalHighlights: {
    title: string;
    summary: string;
  }[];
  aboutIntro: string[];
  interests: string[];
  contactHeading: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  coursework: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  category: string;
}

export interface LocalRepoOverride {
  repoName: string;
  displayTitle?: string;
  description: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  technologies: string[];
  pinned?: boolean;
  highlights?: string[];
  architectureNotes?: string;
}
