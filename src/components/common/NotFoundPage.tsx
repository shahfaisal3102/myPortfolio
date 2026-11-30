import {Button, Container, Stack, Text, Title} from '@mantine/core';
import {IconArrowLeft} from '@tabler/icons-react';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export function NotFoundPage({onReturnHome}: NotFoundPageProps) {
  return (
    <Container
      size="sm"
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Stack gap="lg" align="flex-start">
        <Text
          ff="monospace"
          fz="sm"
          style={{color: 'var(--accent-gold)', letterSpacing: '0.08em'}}
        >
          404 · PAGE NOT FOUND
        </Text>
        <Title order={1} fz={{base: 28, sm: 38}}>
          This path doesn&apos;t exist in the workspace.
        </Title>
        <Text style={{color: 'var(--text-secondary)'}}>
          The requested route could not be resolved. Return to the Overview tab
          to explore Shah Faisal Khan&apos;s repositories, experience, and skills.
        </Text>
        <Button
          onClick={onReturnHome}
          leftSection={<IconArrowLeft size={16} />}
          color="gold"
          variant="filled"
          style={{color: 'var(--accent-gold-on)'}}
        >
          Return to Overview
        </Button>
      </Stack>
    </Container>
  );
}
