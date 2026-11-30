import {useEffect, useRef} from 'react';
import {IconAward, IconFileText, IconSchool} from '@tabler/icons-react';
import profilePhoto from '../../assets/profile.png';
import {ContactPanel} from '../../components/common/ContactPanel';
import {certificationsList, educationList} from '../../data/education';
import {personalInfo} from '../../data/personal';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import styles from './AboutPage.module.scss';

export function AboutPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-about-panel]', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={styles.stack}>
      <section className={styles.docPanel} data-about-panel>
        <div className={styles.docHeader}>
          <IconFileText size={14} style={{color: 'var(--accent-gold)'}} />
          <span>
            {personalInfo.username} / <strong>ABOUT.md</strong>
          </span>
        </div>

        <div className={styles.docBody}>
          <div className={styles.authorStrip}>
            <div className={styles.authorAvatar}>
              <img
                src={profilePhoto}
                alt={`${personalInfo.fullName} profile photograph`}
              />
            </div>
            <div>
              <div className={styles.authorName}>{personalInfo.fullName}</div>
              <div className={styles.authorMeta}>
                @{personalInfo.username} · {personalInfo.roleTitle} ·{' '}
                {personalInfo.location}
              </div>
            </div>
          </div>

          <h2 className={styles.docHeading}>Professional Journey</h2>
          {personalInfo.aboutIntro.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <div className={styles.twoCol}>
        <section className={styles.docPanel} data-about-panel>
          <div className={styles.docHeader}>
            <IconSchool size={14} style={{color: 'var(--accent-gold)'}} />
            <strong>Education</strong>
          </div>

          <div className={styles.docBody}>
            {educationList.map((edu) => (
              <div key={edu.id}>
                <h3 className={styles.eduTitle}>{edu.degree}</h3>
                <p className={styles.eduInstitution}>{edu.institution}</p>
                <div className={`${styles.eduMeta} tabular-nums`}>
                  {edu.period} · {edu.score}
                </div>
                <ul className={styles.cleanList}>
                  {edu.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.docPanel} data-about-panel>
          <div className={styles.docHeader}>
            <IconAward size={14} style={{color: 'var(--accent-gold)'}} />
            <strong>Certifications</strong>
          </div>

          <div className={styles.docBody}>
            {certificationsList.map((cert) => (
              <div key={cert.id} className={styles.certItem}>
                <div className={styles.certIssuer}>
                  {cert.issuer} · {cert.category}
                </div>
                <div className={styles.certTitle}>{cert.title}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={styles.docPanel} data-about-panel>
        <div className={styles.docHeader}>
          <strong>Interests & Focus</strong>
        </div>

        <div className={styles.docBody}>
          <ul className={styles.cleanList}>
            {personalInfo.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </section>

      <div data-about-panel>
        <ContactPanel />
      </div>
    </div>
  );
}
