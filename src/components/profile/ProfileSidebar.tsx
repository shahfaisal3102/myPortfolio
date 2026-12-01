import {useEffect, useRef, useState} from 'react';
import {useClipboard} from '@mantine/hooks';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase,
  IconBuilding,
  IconCheck,
  IconCopy,
  IconDownload,
  IconMail,
  IconMapPin,
  IconUsers,
} from '@tabler/icons-react';
import profilePhoto from '../../assets/profile1.png';
import {personalInfo} from '../../data/personal';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import type {GitHubUserProfile} from '../../types/portfolio';
import styles from './ProfileSidebar.module.scss';

interface ProfileSidebarProps {
  profile: GitHubUserProfile | null;
  repoCount: number;
}

export function ProfileSidebar({profile, repoCount}: ProfileSidebarProps) {
  const sidebarRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const clipboard = useClipboard({timeout: 1800});

  useEffect(() => {
    if (!sidebarRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(sidebarRef.current, {
        x: -16,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, sidebarRef);

    return () => ctx.revert();
  }, []);

  const avatarSrc = profilePhoto;

  return (
    <aside ref={sidebarRef} className={styles.sidebar}>
      <div className={styles.identityBlock}>
        <div className={styles.avatarFrame}>
          {!imgError ? (
            <img
              src={avatarSrc}
              alt={`${personalInfo.fullName} profile photograph`}
              className={styles.avatarImg}
              onError={() => setImgError(true)}
            />
          ) : (
            <span className={styles.avatarMonogram}>SFK</span>
          )}
        </div>

        <div className={styles.names}>
          <h1 className={styles.fullName}>{personalInfo.fullName}</h1>
          <span className={styles.username}>@{personalInfo.username}</span>
          <span className={styles.roleLine}>{personalInfo.roleTitle}</span>
        </div>
      </div>

      <p className={styles.bio}>{personalInfo.shortBio}</p>

      <div className={styles.actionRow}>
        <a
          href={personalInfo.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubFollowBtn}
        >
          <IconBrandGithub size={15} stroke={1.8} />
          <span>View GitHub Profile</span>
        </a>

        {personalInfo.resumeUrl ? (
          <a
            href={personalInfo.resumeUrl}
            download
            className={styles.resumeBtn}
          >
            <IconDownload size={15} stroke={1.85} />
            <span>Download Resume</span>
          </a>
        ) : null}
      </div>

      <div className={styles.statsRow}>
        <IconUsers size={15} style={{color: 'var(--text-muted)'}} />
        <span className="tabular-nums">
          <strong>{profile?.followers ?? 4}</strong> followers
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          <strong>{profile?.following ?? 7}</strong> following
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          <strong>{repoCount}</strong> repos
        </span>
      </div>

      <div className={styles.divider} />

      <div className={styles.metaList}>
        <div className={styles.metaItem}>
          <IconBuilding size={16} stroke={1.75} />
          <span>{personalInfo.currentCompany}</span>
        </div>

        <div className={styles.metaItem}>
          <IconBriefcase size={16} stroke={1.75} />
          <span>
            {personalInfo.roleTitle} ·{' '}
            <span className="tabular-nums">{personalInfo.currentDuration}</span>
          </span>
        </div>

        <div className={styles.metaItem}>
          <IconMapPin size={16} stroke={1.75} />
          <span>{personalInfo.location}</span>
        </div>

        <div className={styles.metaItem}>
          <IconMail size={16} stroke={1.75} />
          <span style={{display: 'inline-flex', alignItems: 'center'}}>
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <button
              type="button"
              onClick={() => clipboard.copy(personalInfo.email)}
              className={styles.copyBtn}
              aria-label="Copy email address"
              title="Copy email"
            >
              {clipboard.copied ? (
                <IconCheck size={14} color="var(--success-green)" />
              ) : (
                <IconCopy size={14} />
              )}
            </button>
          </span>
        </div>

        <div className={styles.metaItem}>
          <IconBrandGithub size={16} stroke={1.75} />
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/{personalInfo.username}
          </a>
        </div>

        <div className={styles.metaItem}>
          <IconBrandLinkedin size={16} stroke={1.75} />
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </aside>
  );
}
