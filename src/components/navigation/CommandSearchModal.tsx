import {useMemo, useState} from 'react';
import {Modal, Stack, Text, TextInput} from '@mantine/core';
import {
  IconArrowRight,
  IconCode,
  IconFolderCode,
  IconSearch,
} from '@tabler/icons-react';
import {skillCategories} from '../../data/skills';
import type {EnrichedRepository, WorkspaceTab} from '../../types/portfolio';

interface CommandSearchModalProps {
  opened: boolean;
  onClose: () => void;
  repositories: EnrichedRepository[];
  onSelectRepo: (repo: EnrichedRepository) => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
}

export function CommandSearchModal({
  opened,
  onClose,
  repositories,
  onSelectRepo,
  onNavigateTab,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedRepos = repositories
      .filter((r) => {
        if (!q) {
          return r.pinned;
        }
        return (
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          (r.language ?? '').toLowerCase().includes(q) ||
          r.technologies.some((t) => t.toLowerCase().includes(q))
        );
      })
      .slice(0, 6);

    const allSkills = skillCategories.flatMap((cat) =>
      cat.items.map((item) => ({name: item.name, category: cat.title}))
    );
    const matchedSkills = q
      ? allSkills
          .filter(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              s.category.toLowerCase().includes(q)
          )
          .slice(0, 6)
      : [];

    return {matchedRepos, matchedSkills};
  }, [query, repositories]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      size="lg"
      withCloseButton={false}
      padding="md"
      styles={{
        content: {
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          color: 'var(--text-primary)',
        },
        overlay: {
          backgroundColor: 'rgba(1, 4, 9, 0.72)',
          backdropFilter: 'blur(3px)',
        },
      }}
    >
      <Stack gap="md">
        <TextInput
          autoFocus
          placeholder="Search repositories, languages, or skills..."
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          leftSection={<IconSearch size={16} />}
          styles={{
            input: {
              backgroundColor: 'var(--bg-main)',
              borderColor: 'var(--border-default)',
              color: 'var(--text-primary)',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.85rem',
            },
          }}
        />

        <div>
          <Text
            fz={11}
            fw={600}
            tt="uppercase"
            mb={6}
            style={{
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
            }}
          >
            {query.trim() ? 'Matching Repositories' : 'Pinned Repositories'}
          </Text>

          {results.matchedRepos.length === 0 ? (
            <Text fz="xs" style={{color: 'var(--text-secondary)'}} py={6}>
              No repositories matched &ldquo;{query}&rdquo;.
            </Text>
          ) : (
            <Stack gap={4}>
              {results.matchedRepos.map((repo) => (
                <button
                  key={repo.id}
                  type="button"
                  onClick={() => {
                    onSelectRepo(repo);
                    handleClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid transparent',
                    backgroundColor: 'transparent',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
                    e.currentTarget.style.borderColor = 'var(--border-default)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      overflow: 'hidden',
                    }}
                  >
                    <IconFolderCode
                      size={16}
                      style={{color: 'var(--accent-gold)', flexShrink: 0}}
                    />
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {repo.name}
                    </span>
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      flexShrink: 0,
                    }}
                  >
                    {repo.language ?? 'Project'}
                  </span>
                </button>
              ))}
            </Stack>
          )}
        </div>

        {results.matchedSkills.length > 0 ? (
          <div>
            <Text
              fz={11}
              fw={600}
              tt="uppercase"
              mb={6}
              style={{
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
              }}
            >
              Skills & Technologies
            </Text>
            <Stack gap={4}>
              {results.matchedSkills.map((skill) => (
                <button
                  key={`${skill.category}-${skill.name}`}
                  type="button"
                  onClick={() => {
                    onNavigateTab('skills');
                    handleClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    width: '100%',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.84rem',
                    }}
                  >
                    <IconCode size={15} style={{color: 'var(--link-blue)'}} />
                    <span>{skill.name}</span>
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <span>{skill.category}</span>
                    <IconArrowRight size={13} />
                  </span>
                </button>
              ))}
            </Stack>
          </div>
        ) : null}
      </Stack>
    </Modal>
  );
}
