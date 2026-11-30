import {Button, Divider, Group, Modal, Stack, Text} from '@mantine/core';
import {
  IconBrandGithub,
  IconExternalLink,
  IconGitFork,
  IconStar,
} from '@tabler/icons-react';
import {
  formatRelativeDate,
  getLanguageColor,
} from '../../services/githubService';
import type {EnrichedRepository} from '../../types/portfolio';

interface RepoDetailModalProps {
  repo: EnrichedRepository | null;
  onClose: () => void;
}

export function RepoDetailModal({repo, onClose}: RepoDetailModalProps) {
  return (
    <Modal
      opened={Boolean(repo)}
      onClose={onClose}
      size="lg"
      centered
      padding="lg"
      title={
        repo ? (
          <Group gap="xs">
            <IconBrandGithub size={18} style={{color: 'var(--accent-gold)'}} />
            <Text className="font-mono" fw={600} fz="md">
              {repo.fullName}
            </Text>
          </Group>
        ) : null
      }
      styles={{
        content: {
          backgroundColor: 'var(--bg-card)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-default)',
        },
        header: {
          backgroundColor: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-default)',
          paddingBottom: '0.85rem',
        },
        close: {
          color: 'var(--text-primary)',
        },
        overlay: {
          backgroundColor: 'rgba(1, 4, 9, 0.72)',
          backdropFilter: 'blur(3px)',
        },
      }}
    >
      {repo ? (
        <Stack gap="md" pt="xs">
          <Text fz="sm" style={{color: 'var(--text-primary)', lineHeight: 1.65}}>
            {repo.description}
          </Text>

          <Group gap="lg" fz="xs" style={{color: 'var(--text-secondary)'}}>
            {repo.language ? (
              <Group gap={6}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: getLanguageColor(repo.language),
                  }}
                />
                <span>{repo.language}</span>
              </Group>
            ) : null}

            <Group gap={4} className="tabular-nums">
              <IconStar size={14} />
              <span>{repo.stars} stars</span>
            </Group>

            <Group gap={4} className="tabular-nums">
              <IconGitFork size={14} />
              <span>{repo.forks} forks</span>
            </Group>

            <span className="tabular-nums">
              Pushed {formatRelativeDate(repo.pushedAt)}
            </span>
          </Group>

          {repo.highlights && repo.highlights.length > 0 ? (
            <>
              <Divider color="var(--border-default)" />
              <div>
                <Text fz="xs" fw={600} mb={6}>
                  Engineering Notes
                </Text>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.15rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.84rem',
                    lineHeight: 1.6,
                  }}
                >
                  {repo.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}

          {repo.technologies.length > 0 ? (
            <>
              <Divider color="var(--border-default)" />
              <div>
                <Text fz="xs" fw={600} mb={6}>
                  Technologies & Categories
                </Text>
                <Text
                  className="font-mono"
                  fz="xs"
                  style={{color: 'var(--text-secondary)'}}
                >
                  {repo.technologies.join(' · ')}
                </Text>
                <Text
                  fz="xs"
                  mt={4}
                  style={{color: 'var(--accent-gold)'}}
                >
                  Categories: {repo.categories.join(' / ')}
                </Text>
              </div>
            </>
          ) : null}

          <Text fz={11} style={{color: 'var(--text-muted)'}}>
            Description source:{' '}
            {repo.descriptionSource === 'github'
              ? 'GitHub repository metadata'
              : 'Local curated portfolio metadata (src/data/projects.ts)'}
          </Text>

          <Divider color="var(--border-default)" />

          <Group justify="space-between">
            <Group gap="sm">
              <Button
                component="a"
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="xs"
                color="gold"
                leftSection={<IconBrandGithub size={15} />}
                rightSection={<IconExternalLink size={13} />}
                style={{color: 'var(--accent-gold-on)'}}
              >
                Open on GitHub
              </Button>

              {repo.homepageUrl ? (
                <Button
                  component="a"
                  href={repo.homepageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="xs"
                  variant="outline"
                  rightSection={<IconExternalLink size={13} />}
                  style={{
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Live Demo
                </Button>
              ) : null}
            </Group>

            <Button
              size="xs"
              variant="subtle"
              onClick={onClose}
              style={{color: 'var(--text-secondary)'}}
            >
              Close
            </Button>
          </Group>
        </Stack>
      ) : null}
    </Modal>
  );
}
