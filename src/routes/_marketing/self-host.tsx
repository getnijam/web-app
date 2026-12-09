import type { ReactNode } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon } from '@hugeicons/core-free-icons';
import { SIGNUP_ROUTE } from '@/lib/routes';
import { SELF_HOSTING_DOCS_URL, SOURCE_URL } from '@/lib/cloud';
import { CTA } from '@/components/home/components/CTA';
import { CodePanel } from '@/components/home/components/CodePanel';
import { Reveal } from '@/components/home/Reveal';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Flex } from '@/components/ui/flex';
import { Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/_marketing/self-host')({
  head: () =>
    seo({
      title: 'Self-host',
      description:
        'Nijam is free and open source under the MIT license. Run it on your own infrastructure with no limits, or try the hosted sandbox: one organization and 1,000 tests a month.',
      path: '/self-host',
    }),
  component: SelfHostPage,
});

const STRONG = 'font-semibold text-foreground';

type Option = {
  name: string;
  recommended?: boolean;
  figure: string;
  figureNote: string;
  blurb: string;
  action: ReactNode;
  features: ReactNode[];
};

const OPTIONS: Option[] = [
  {
    name: 'Your own instance',
    recommended: true,
    figure: 'No limits',
    figureNote: 'on your infrastructure',
    blurb:
      'The whole product on your own Postgres and bucket. For teams that report from CI every day.',
    action: (
      <Button asChild size="lg" className="mt-6 w-full">
        <a href="#deploy">Read the deploy guide</a>
      </Button>
    ),
    features: [
      <>
        <strong className={STRONG}>Unlimited</strong> tests, organizations, and members
      </>,
      'Runs, traces, and video stay in your cloud',
      'History kept as long as your database keeps it',
      'Single sign-on through your own identity provider',
      'Set your own limits, or none',
    ],
  },
  {
    name: 'Hosted sandbox',
    figure: '1,000 tests',
    figureNote: 'a month, free',
    blurb:
      'The same product on nijam.dev, capped so it can stay free. For a first look with your own suite.',
    action: (
      <Button asChild size="lg" variant="outline" className="mt-6 w-full">
        <Link to={SIGNUP_ROUTE}>Start on nijam.dev</Link>
      </Button>
    ),
    features: [
      <>
        <strong className={STRONG}>1,000</strong> test results per organization, per month
      </>,
      <>
        <strong className={STRONG}>1</strong> organization per account, unlimited members
      </>,
      'Every feature except single sign-on',
      'No card, no trial clock',
      'Reporting pauses at the limit and resumes next cycle',
    ],
  },
];

const STEPS: { title: string; body: string }[] = [
  {
    title: 'Clone.',
    body: 'The deploy repo holds one Compose file and one example env file. Postgres and object storage are bundled, and you can swap in your own.',
  },
  {
    title: 'Configure.',
    body: 'Copy the example env file. It runs on localhost as it is. On a domain, set your two URLs and the encryption key. Email, Google and GitHub sign-in, single sign-on, Slack, GitHub, and GitLab are optional.',
  },
  {
    title: 'Start.',
    body: 'Bring the stack up, create the first account, and point your reporter at your own API URL.',
  },
];

const ENV_FILE = `WEB_URL=https://nijam.[your-domain]
API_PUBLIC_URL=https://api.nijam.[your-domain]
SECRET_ENCRYPTION_KEY=[openssl rand -base64 32]`;

const ENV_LIMITS = `# Optional limits. Unset means unlimited.
# MAX_TESTS_PER_MONTH=
# MAX_ORGS_PER_USER=`;

const LIMITS: { variable: string; caps: string; hosted: string }[] = [
  {
    variable: 'MAX_TESTS_PER_MONTH',
    caps: 'Test results per organization, per monthly cycle',
    hosted: '1000',
  },
  {
    variable: 'MAX_ORGS_PER_USER',
    caps: 'Organizations one account can create',
    hosted: '1',
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is anything held back from the open source version?',
    a: 'No. Every feature and integration is in the same repositories, with no gate. Single sign-on is set in your env file, so it runs on your instance and not on nijam.dev.',
  },
  {
    q: 'Can I move from the sandbox to my own instance?',
    a: 'Yes, for new runs. Change the reporter’s API URL, project ID, and key, and they land on your instance. History does not move: nothing exports it from nijam.dev or imports it into your instance, so your own instance starts empty.',
  },
  {
    q: 'What is the license?',
    a: 'MIT, the same as the reporters. Use it, change it, host it.',
  },
];

const HEADING = 'text-3xl font-bold tracking-tight text-balance';
// Column widths shared by the limits table's header and rows.
const COL_VARIABLE = 'w-56 shrink-0 px-5';
const COL_CAPS = 'min-w-0 flex-1 px-5';
const COL_VALUE = 'w-28 shrink-0 px-5';

function OptionCard({ option }: { option: Option }) {
  return (
    <Card className={cn('flex h-full flex-col p-7', option.recommended && 'border-primary/50')}>
      <Flex align="center" gap={2}>
        <Text as="h2" className="text-lg font-semibold tracking-tight">
          {option.name}
        </Text>
        {option.recommended && (
          <Text
            as="span"
            className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary"
          >
            Recommended
          </Text>
        )}
      </Flex>

      <Flex align="baseline" gap={2} wrap className="mt-4">
        <Text as="span" className="text-4xl font-bold tracking-tight">
          {option.figure}
        </Text>
        <Text as="span" className="text-sm text-muted-foreground">
          {option.figureNote}
        </Text>
      </Flex>

      <Text className="mt-3 text-sm text-pretty text-muted-foreground">{option.blurb}</Text>

      {option.action}

      <Flex as="ul" direction="col" gap={3} className="mt-7">
        {option.features.map((feature, i) => (
          <Flex as="li" key={i} align="start" gap={2.5}>
            <HugeiconsIcon
              icon={Tick02Icon}
              size={18}
              strokeWidth={2.2}
              className="mt-0.5 shrink-0 text-primary"
            />
            <Text as="span" className="text-sm text-muted-foreground">
              {feature}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Card>
  );
}

function SelfHostPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Text as="h1" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Free, open source, and yours to run.
          </Text>
          <Text className="mt-4 text-lg text-pretty text-muted-foreground">
            There are no plans and nothing to buy. Run Nijam on your own infrastructure with no
            limits, or use the hosted sandbox to see it working on your suite first.
          </Text>
        </Reveal>

        <Grid cols={[1, 1, 2]} gap={6} className="mx-auto mt-12 max-w-4xl">
          {OPTIONS.map((option) => (
            <Reveal key={option.name}>
              <OptionCard option={option} />
            </Reveal>
          ))}
        </Grid>

        <Text
          align="center"
          className="mx-auto mt-12 max-w-xl text-sm text-pretty text-muted-foreground"
        >
          A test result is one reported attempt. Retries and shards count, and Playwright, pytest,
          and Vitest all count the same. The batch that crosses the limit is stored in full.
        </Text>

        <section id="deploy" className="mt-20 scroll-mt-24">
          <Reveal>
            <Grid cols={[1, 1, 2]} className="items-start gap-14">
              <Flex direction="col" gap={6} className="min-w-0">
                <div>
                  <Text as="h2" className={HEADING}>
                    Deploy in three steps
                  </Text>
                  <Text className="mt-3 text-base text-pretty text-muted-foreground">
                    One Compose file runs the API, the dashboard, Postgres, and object storage.
                  </Text>
                </div>

                <Flex as="ol" direction="col" className="border-b border-border">
                  {STEPS.map((step, i) => (
                    <Flex as="li" key={step.title} gap={4} className="border-t border-border py-4">
                      <Text
                        as="span"
                        className="w-6 shrink-0 font-mono text-sm text-muted-foreground"
                      >
                        {i + 1}
                      </Text>
                      <Text className="text-sm text-pretty text-muted-foreground">
                        <strong className={STRONG}>{step.title}</strong> {step.body}
                      </Text>
                    </Flex>
                  ))}
                </Flex>

                <Flex gap={3} wrap>
                  <Button asChild size="lg">
                    <a href={SELF_HOSTING_DOCS_URL} target="_blank" rel="noopener noreferrer">
                      Open the full guide
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                      View source on GitHub
                    </a>
                  </Button>
                </Flex>
              </Flex>

              <CodePanel label=".env" code={ENV_FILE} comment={ENV_LIMITS} />
            </Grid>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <Text as="h2" className={HEADING}>
              The only two limits in the codebase
            </Text>
            <Text className="mt-3 max-w-2xl text-base text-pretty text-muted-foreground">
              The hosted sandbox is the same build as yours with two variables set. There is no
              license key and no flag for a paid tier.
            </Text>

            <div className="mt-6 overflow-x-auto">
              <Card role="table" aria-label="Limit variables" className="min-w-160 overflow-hidden">
                <Flex
                  role="row"
                  className="bg-muted/40 py-3 text-xs font-medium text-muted-foreground"
                >
                  <Text as="span" role="columnheader" className={COL_VARIABLE}>
                    Variable
                  </Text>
                  <Text as="span" role="columnheader" className={COL_CAPS}>
                    What it caps
                  </Text>
                  <Text as="span" role="columnheader" className={COL_VALUE}>
                    nijam.dev
                  </Text>
                  <Text as="span" role="columnheader" className={COL_VALUE}>
                    Unset
                  </Text>
                </Flex>
                {LIMITS.map((limit) => (
                  <Flex
                    key={limit.variable}
                    role="row"
                    align="center"
                    className="border-t border-border py-3.5 text-sm"
                  >
                    <Text
                      as="span"
                      role="rowheader"
                      className={cn(COL_VARIABLE, 'font-mono text-xs')}
                    >
                      {limit.variable}
                    </Text>
                    <Text as="span" role="cell" className={cn(COL_CAPS, 'text-muted-foreground')}>
                      {limit.caps}
                    </Text>
                    <Text as="span" role="cell" className={cn(COL_VALUE, 'font-mono text-xs')}>
                      {limit.hosted}
                    </Text>
                    <Text as="span" role="cell" className={COL_VALUE}>
                      Unlimited
                    </Text>
                  </Flex>
                ))}
              </Card>
            </div>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <Grid cols={[1, 1, 3]} className="gap-x-14 gap-y-8">
              <Text as="h2" className={HEADING}>
                Questions
              </Text>
              <Flex direction="col" className="min-w-0 border-b border-border md:col-span-2">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="border-t border-border py-4.5">
                    <Text as="h3" className="text-base font-semibold">
                      {faq.q}
                    </Text>
                    <Text className="mt-1.5 text-sm text-pretty text-muted-foreground">
                      {faq.a}
                    </Text>
                  </div>
                ))}
              </Flex>
            </Grid>
          </Reveal>
        </section>
      </main>

      <CTA
        title="Run it where your CI runs."
        description="Deploy Nijam on your own infrastructure in an afternoon, or point one project at the hosted sandbox first. Same product either way."
      />
    </>
  );
}
