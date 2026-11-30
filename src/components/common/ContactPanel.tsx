import {useState} from 'react';
import {Button, Stack, Text, TextInput, Textarea} from '@mantine/core';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconSend,
} from '@tabler/icons-react';
import {personalInfo} from '../../data/personal';
import styles from './ContactPanel.module.scss';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPanel() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    | {type: 'idle'}
    | {type: 'sent'; message: string}
    | {type: 'unconfigured'; mailtoHref: string}
    | {type: 'error'; message: string}
  >({type: 'idle'});

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Name is required (min 2 chars).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Valid email is required.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Subject is required.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const buildMailtoHref = (): string => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!personalInfo.contactFormEndpoint) {
      setSubmitState({
        type: 'unconfigured',
        mailtoHref: buildMailtoHref(),
      });
      return;
    }

    setSubmitting(true);
    setSubmitState({type: 'idle'});

    try {
      const response = await fetch(personalInfo.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed.');
      }

      setSubmitState({
        type: 'sent',
        message: 'Inquiry submitted successfully via configured endpoint.',
      });
      setValues({name: '', email: '', subject: '', message: ''});
    } catch {
      setSubmitState({
        type: 'error',
        message:
          'Unable to reach the configured submission endpoint. Use your mail client below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyles = {
    label: {
      color: 'var(--text-secondary)',
      fontSize: '0.78rem',
      fontWeight: 500,
      marginBottom: '0.25rem',
    },
    input: {
      backgroundColor: 'var(--bg-main)',
      borderColor: 'var(--border-default)',
      color: 'var(--text-primary)',
      fontSize: '0.84rem',
    },
  };

  return (
    <section className={styles.panel} aria-label="Contact panel">
      <div className={styles.layout}>
        <div>
          <h3 className={styles.heading}>{personalInfo.contactHeading}</h3>
          <p className={styles.lead}>
            Open to engineering roles, full-stack product builds, and technical
            collaborations.
          </p>

          <div className={styles.linksList}>
            <div className={styles.linkRow}>
              <IconMail size={16} stroke={1.75} />
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </div>
            <div className={styles.linkRow}>
              <IconBrandGithub size={16} stroke={1.75} />
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/{personalInfo.username}
              </a>
            </div>
            <div className={styles.linkRow}>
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
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="xs">
            <div className={styles.formGrid}>
              <TextInput
                label="Name"
                placeholder="Your name"
                size="xs"
                required
                value={values.name}
                error={errors.name}
                onChange={(e) =>
                  setValues({...values, name: e.currentTarget.value})
                }
                styles={inputStyles}
              />
              <TextInput
                label="Email"
                placeholder="you@domain.com"
                type="email"
                size="xs"
                required
                value={values.email}
                error={errors.email}
                onChange={(e) =>
                  setValues({...values, email: e.currentTarget.value})
                }
                styles={inputStyles}
              />
            </div>

            <TextInput
              label="Subject"
              placeholder="Project or engineering inquiry"
              size="xs"
              required
              value={values.subject}
              error={errors.subject}
              onChange={(e) =>
                setValues({...values, subject: e.currentTarget.value})
              }
              styles={inputStyles}
            />

            <Textarea
              label="Message"
              placeholder="Write your message..."
              size="xs"
              minRows={3}
              autosize
              required
              value={values.message}
              error={errors.message}
              onChange={(e) =>
                setValues({...values, message: e.currentTarget.value})
              }
              styles={inputStyles}
            />

            <Button
              type="submit"
              size="xs"
              loading={submitting}
              color="gold"
              leftSection={<IconSend size={14} />}
              style={{
                color: 'var(--accent-gold-on)',
                alignSelf: 'flex-start',
                marginTop: '0.25rem',
              }}
            >
              Validate & Send
            </Button>
          </Stack>

          {submitState.type === 'unconfigured' ? (
            <div className={styles.notice} role="status">
              <Text fz="xs" fw={600} mb={4}>
                Validated — no backend endpoint configured
              </Text>
              <Text fz="xs" style={{color: 'var(--text-secondary)'}} mb={8}>
                Configure <code>personalInfo.contactFormEndpoint</code> for
                direct submissions, or launch your pre-filled email draft:
              </Text>
              <Button
                component="a"
                href={submitState.mailtoHref}
                size="xs"
                color="gold"
                leftSection={<IconMail size={13} />}
                style={{color: 'var(--accent-gold-on)'}}
              >
                Open Email Client
              </Button>
            </div>
          ) : null}

          {submitState.type === 'sent' ? (
            <div className={styles.notice} role="status">
              <Text fz="xs" fw={600} style={{color: 'var(--success-green)'}}>
                {submitState.message}
              </Text>
            </div>
          ) : null}

          {submitState.type === 'error' ? (
            <div className={styles.notice} role="alert">
              <Text fz="xs" mb={8}>
                {submitState.message}
              </Text>
              <Button
                component="a"
                href={buildMailtoHref()}
                size="xs"
                variant="outline"
                leftSection={<IconMail size={13} />}
                style={{
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              >
                Send via Email Client
              </Button>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
