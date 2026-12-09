import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { SELF_HOST_ROUTE, SIGNUP_ROUTE } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { useQuery } from '@tanstack/react-query';
import { meQueryOptions } from '@/lib/me-query';
import { cn } from '@/lib/utils';
import { DashboardLink } from './DashboardLink';
import { Reveal } from '../Reveal';
import { DOCS_URL } from '../config';

// Buttons that sit on the dark band: same shape as the defaults, recolored for it.
const ON_BAND = 'text-background hover:bg-background/10 hover:text-background';

/**
 * Closing call-to-action band. Sits right above the Footer on every public page;
 * the heading/blurb vary per page (defaults to the home copy) but the buttons +
 * note stay identical. Same order as the Hero: "Deploy your own" is the primary
 * action, the hosted sandbox is secondary (the dashboard, once signed in).
 */
export function CTA({
  title = 'Stop guessing why your tests fail',
  description = 'Point your CI at Nijam and get the dashboard your test suite has been missing, flakiness, analytics and root cause in one place, for Playwright, pytest and Vitest.',
}: {
  title?: string;
  description?: ReactNode;
} = {}) {
  const user = useQuery(meQueryOptions()).data?.user;
  return (
    <section className="bg-foreground text-background">
      <Reveal className="mx-auto max-w-6xl px-6 py-24 text-center">
        <Text as="h2" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </Text>
        <Text className="mx-auto mt-4 max-w-xl text-lg text-background/75">{description}</Text>
        <Flex justify="center" gap={3} wrap className="mt-7">
          <Button asChild size="lg">
            <Link to={SELF_HOST_ROUTE}>Deploy your own</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className={cn('border-background/25 bg-transparent', ON_BAND)}
          >
            {user ? (
              <DashboardLink>Go to dashboard</DashboardLink>
            ) : (
              <Link to={SIGNUP_ROUTE}>Try the hosted sandbox</Link>
            )}
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className={cn('dark:hover:bg-background/10', ON_BAND)}
          >
            <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
              Read the docs
            </a>
          </Button>
        </Flex>
        <Text className="mt-4.5 text-xs text-background/60">
          Open source · the hosted sandbox is free for one organization and 1,000 tests a month ·
          works with GitHub Actions, Jenkins, GitLab CI and CircleCI
        </Text>
      </Reveal>
    </section>
  );
}
