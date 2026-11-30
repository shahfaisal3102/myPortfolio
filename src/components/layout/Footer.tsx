import {
  IconArrowUp,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconTerminal2,
} from '@tabler/icons-react';
import {personalInfo} from '../../data/personal';
import {prefersReducedMotion} from '../../lib/gsap';
import type {WorkspaceTab} from '../../types/portfolio';
import styles from './Footer.module.scss';

interface FooterProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
}

const FOOTER_TABS: {id: WorkspaceTab; label: string}[] = [
  {id: 'overview', label: 'Overview'},
  {id: 'repositories', label: 'Repositories'},
  {id: 'experience', label: 'Experience'},
  {id: 'skills', label: 'Skills'},
  {id: 'about', label: 'About'},
];

export function Footer({activeTab, onSelectTab}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.leftGroup}>
          <span className={styles.brandMark}>
            <IconTerminal2 size={15} style={{color: 'var(--accent-gold)'}} />
            FAISAL<span>.DEV</span>
          </span>
          <span className="tabular-nums">
            © {currentYear} {personalInfo.fullName}
          </span>
        </div>

        <nav className={styles.navLinks} aria-label="Footer navigation">
          {FOOTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`${styles.navBtn} ${
                activeTab === tab.id ? styles.navBtnActive : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className={styles.rightGroup}>
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
            aria-label="GitHub"
          >
            <IconBrandGithub size={15} />
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin size={15} />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className={styles.externalLink}
            aria-label="Email"
          >
            <IconMail size={15} />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            className={styles.backTop}
          >
            <span>Top</span>
            <IconArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
