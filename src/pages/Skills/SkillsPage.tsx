import {useEffect, useMemo, useRef, useState} from 'react';
import {Text, TextInput} from '@mantine/core';
import {IconSearch} from '@tabler/icons-react';
import {TechLogo} from '../../components/common/TechLogo';
import {skillCategories} from '../../data/skills';
import {gsap, prefersReducedMotion} from '../../lib/gsap';
import styles from './SkillsPage.module.scss';

export function SkillsPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return skillCategories;
    }

    return skillCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [query]);

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-skill-panel]', {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={styles.stack}>
      <div className={styles.headerPanel}>
        <div>
          <h2 className={styles.heading}>Technical Skills Explorer</h2>
          <p className={styles.subtext}>
            Languages, frameworks, databases, enterprise platforms, and tooling.
          </p>
        </div>

        <TextInput
          placeholder="Filter skills..."
          size="xs"
          w={220}
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          leftSection={<IconSearch size={14} />}
          styles={{
            input: {
              backgroundColor: 'var(--bg-main)',
              borderColor: 'var(--border-default)',
              color: 'var(--text-primary)',
            },
          }}
        />
      </div>

      {filteredCategories.length === 0 ? (
        <div className={styles.categoryCard}>
          <Text fz="sm" style={{color: 'var(--text-secondary)'}}>
            No skills matched &ldquo;{query}&rdquo;.
          </Text>
        </div>
      ) : (
        <div className={styles.categoriesGrid}>
          {filteredCategories.map((category) => (
            <section
              key={category.id}
              className={styles.categoryCard}
              data-skill-panel
            >
              <div className={styles.catHeader}>
                <h3 className={styles.catTitle}>{category.title}</h3>
                <p className={styles.catSubtitle}>{category.subtitle}</p>
              </div>

              <div className={styles.badgesGrid}>
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className={styles.techBadge}
                    title={item.detail}
                  >
                    <TechLogo name={item.name} size={17} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
