import { createFileRoute } from '@tanstack/react-router';
import type { IconSvgElement } from '@hugeicons/react';
import {
  ContainerIcon,
  RocketIcon,
  Bug01Icon,
  Target01Icon,
  AiChat02Icon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons';
import { Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { CTA } from '@/components/home/components/CTA';
import { Reveal } from '@/components/home/Reveal';
import { MockPair } from '@/components/compare/ProductMockups';
import { ReportPortalMock } from '@/components/compare/ReportPortalMock';
import { CompareTable, type CompareGroup } from '@/components/compare/CompareTable';
import { ReportPortalWordmark } from '@/components/compare/ReportPortalWordmark';
import {
  CompareActions,
  SectionHead,
  ReasonCard,
  FrameworkCard,
  CostCard,
  NijamCostCard,
  FeatureLegend,
} from '@/components/compare/sections';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/_marketing/compare/reportportal')({
  head: () =>
    seo({
      title: 'Nijam vs ReportPortal',
      description:
        'Nijam vs ReportPortal for test reporting. Both are open source and both run on your own infrastructure. ReportPortal is a broad analytics platform to stand up and configure. Nijam is two containers that report Playwright, pytest, and Vitest and are useful on the first run.',
      path: '/compare/reportportal',
    }),
  component: CompareReportPortalPage,
});

// Both products are open source and both are run by the team that uses them, so the
// honest comparison is not hosted vs self-hosted: it is how much there is to stand up and
// configure before the first useful report. Claims are kept fair (ReportPortal's ML
// auto-analysis, language breadth, and managed SaaS are real strengths).
const GROUPS: CompareGroup[] = [
  {
    title: 'Running it',
    rows: [
      {
        feature: 'What it is',
        competitor: { text: 'An open-source test analytics platform' },
        nijam: { text: 'An open source test-reporting dashboard' },
      },
      {
        feature: 'Where it runs',
        competitor: { state: 'yes', text: 'Your infrastructure, or a paid managed SaaS' },
        nijam: { state: 'yes', text: 'Your infrastructure' },
      },
      {
        feature: 'What you operate',
        competitor: { state: 'partial', text: 'Docker, Postgres, and analytics services' },
        nijam: { state: 'yes', text: 'Two containers, a Postgres, and a bucket' },
      },
      {
        feature: 'Onboarding',
        competitor: { state: 'partial', text: 'Stand up the platform, configure agents' },
        nijam: { state: 'yes', text: 'Compose up, add the reporter, push a run' },
      },
    ],
  },
  {
    title: 'Frameworks',
    rows: [
      {
        feature: 'Playwright',
        competitor: { state: 'partial', text: 'Via a community / agent integration' },
        nijam: { state: 'yes', text: 'First-class: attempts, shards, timeline' },
      },
      {
        feature: 'pytest',
        competitor: { state: 'yes', text: 'Official agent' },
        nijam: { state: 'yes', text: 'First-class plugin' },
      },
      {
        feature: 'Vitest',
        competitor: { state: 'no', text: 'No first-class agent' },
        nijam: { state: 'yes', text: 'First-class reporter' },
      },
      {
        feature: 'Playwright trace viewer',
        competitor: { state: 'no', text: 'Not integrated' },
        nijam: { state: 'yes', text: 'Opens the native Playwright trace' },
      },
    ],
  },
  {
    title: 'Insight',
    rows: [
      {
        feature: 'Failure analysis',
        competitor: { state: 'yes', text: 'ML auto-analysis of failures' },
        nijam: { state: 'yes', text: 'Root cause, trace, and artifacts on one page' },
      },
      {
        feature: 'Flaky ranking',
        competitor: { state: 'partial', text: 'Not a first-class flaky ranking' },
        nijam: { state: 'yes', text: 'Auto-detected and ranked per test' },
      },
      {
        feature: 'Run history',
        competitor: { state: 'yes', text: 'Kept in your instance' },
        nijam: { state: 'yes', text: 'Every run and attempt, in your Postgres' },
      },
      {
        feature: 'Time to value',
        competitor: { state: 'partial', text: 'Dashboards and rules to configure' },
        nijam: { state: 'yes', text: 'Useful on the first run, no config' },
      },
    ],
  },
  {
    title: 'Collaboration & platform',
    rows: [
      {
        feature: 'Team management',
        competitor: { state: 'yes', text: 'Projects, members, roles' },
        nijam: { state: 'yes', text: 'Orgs, members, roles' },
      },
      {
        feature: 'Slack / GitHub / GitLab',
        competitor: { state: 'partial', text: 'Via plugins / config' },
        nijam: { state: 'yes', text: 'PR/MR verdicts and Slack alerts built in' },
      },
      {
        feature: 'AI / MCP access',
        competitor: { state: 'no', text: 'No MCP server for agents' },
        nijam: { state: 'yes', text: 'MCP server for agents' },
      },
      {
        feature: 'Data ownership',
        competitor: { state: 'yes', text: 'You store and secure it' },
        nijam: { state: 'yes', text: 'You store and secure it' },
      },
    ],
  },
  {
    title: 'Cost & ops',
    rows: [
      {
        feature: 'License',
        competitor: { state: 'yes', text: 'Open source' },
        nijam: { state: 'yes', text: 'Open source, MIT' },
      },
      {
        feature: 'Managed option',
        competitor: { state: 'yes', text: 'Paid managed SaaS' },
        nijam: { state: 'no', text: 'None. The hosted sandbox is for trying it' },
      },
      {
        feature: 'Ongoing effort',
        competitor: { state: 'partial', text: 'Patching, scaling, and backups on you' },
        nijam: { state: 'partial', text: 'On you too, for two containers and a database' },
      },
      {
        feature: 'Best for',
        competitor: { text: 'Teams wanting a self-run analytics platform with ML auto-analysis' },
        nijam: {
          text: 'Teams that want self-run reporting for JS and Python tests, working on day one',
        },
      },
    ],
  },
];

const REASONS: { icon: IconSvgElement; tint: string; title: string; body: string }[] = [
  {
    icon: ContainerIcon,
    tint: 'bg-primary/15 text-primary',
    title: 'Two containers, not a platform',
    body: 'Both are open source and both run on your infrastructure. ReportPortal ships as a stack of services to operate. Nijam is two containers, the API and the dashboard, in front of a Postgres and a bucket.',
  },
  {
    icon: RocketIcon,
    tint: 'bg-info/15 text-info',
    title: 'Live in an afternoon',
    body: 'Copy the example env file, bring the stack up, add the reporter, and push a run. There are no agents to wire per project and no dashboards to build first.',
  },
  {
    icon: Bug01Icon,
    tint: 'bg-warning/15 text-warning',
    title: 'Flakiness, ranked',
    body: 'Nijam auto-detects flaky tests and ranks them across runs, out of the box. Flaky ranking is not ReportPortal’s model.',
  },
  {
    icon: Target01Icon,
    tint: 'bg-primary/15 text-primary',
    title: 'Focused, not sprawling',
    body: 'ReportPortal is a broad analytics platform with dashboards, widgets, and rules to configure. Nijam does reporting for three frameworks, well, and every view is there on the first run.',
  },
  {
    icon: AiChat02Icon,
    tint: 'bg-success/15 text-success',
    title: 'AI-ready via MCP',
    body: 'Point your agents at Nijam’s MCP server to ask about failures, flakiness, and history in plain language, right from your editor or CI.',
  },
  {
    icon: Wrench01Icon,
    tint: 'bg-info/15 text-info',
    title: 'Less to maintain',
    body: 'You patch, back up, and scale what you run, and that is true of both. With Nijam it is two containers and one database: a new version is a pull and a restart, and migrations run on boot.',
  },
];

const FRAMEWORKS: { name: string; body: string }[] = [
  {
    name: 'Playwright',
    body: 'Attempts, shards, and a run timeline, plus one click into the native Playwright trace viewer with screenshots and video attached.',
  },
  {
    name: 'pytest',
    body: 'A lightweight pytest plugin streams results from every CI job. No traces required, and flaky tracking is included from the first run.',
  },
  {
    name: 'Vitest',
    body: 'A first-class Vitest reporter turns unit and component runs into the same history, flakiness scoring, and failure views as the rest.',
  },
];

const RP_COST = [
  'Open source, self-hosted for free',
  'You run Docker, Postgres, and analytics services',
  'Managed SaaS is a paid plan',
  'The real cost is infra and ops time',
];
const NIJAM_COST = [
  'Open source under the MIT license, nothing to buy',
  'You run two containers, a Postgres, and a bucket',
  'No test, member, or organization limit on your own instance',
  'Hosted sandbox to try it: free, 1,000 tests a month, one organization',
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Does Nijam replace ReportPortal?',
    a: 'For reporting Playwright, pytest, and Vitest runs, yes, with a smaller stack to operate. ReportPortal is broader (ML auto-analysis, agents for many languages); if you want that and can operate it, it is a strong tool.',
  },
  {
    q: 'Do I need to host anything?',
    a: 'Yes, the same as ReportPortal: both are open source tools you run yourself. The difference is the size of the job. A Nijam instance is two containers, a Postgres database, and a storage bucket, and it works on the first run with no dashboards, rules, or agents to configure.',
  },
  {
    q: 'What about ReportPortal’s ML auto-analysis?',
    a: 'It is a genuine strength for triaging large suites. Nijam takes a different tack: make each run and its flakiness obvious with nothing to configure, and let your own agents query the data over MCP.',
  },
  {
    q: 'Which frameworks are supported?',
    a: 'Playwright, pytest, and Vitest are first-class in Nijam. ReportPortal has agents for many languages, so for other stacks it may be a better fit.',
  },
  {
    q: 'Can I use both?',
    a: 'Yes. Keep ReportPortal where it already fits and send your JavaScript and Python CI results to a Nijam instance beside it. The reporters do not depend on each other.',
  },
  {
    q: 'Is there a hosted version of Nijam?',
    a: 'Only a sandbox. nijam.dev runs the same build, free for one organization and 1,000 tests a month, so you can see your own suite in it before you deploy. ReportPortal sells a managed SaaS. Nijam does not.',
  },
];

function CompareReportPortalPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Text className="text-xs font-semibold tracking-wide text-primary uppercase">
            Comparison
          </Text>
          <Text as="h1" className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Nijam vs ReportPortal
          </Text>
          <Text className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
            ReportPortal is a powerful open-source test analytics platform you run yourself. Nijam
            is open source and self-run too, with a much smaller job: two containers that report
            Playwright, pytest, and Vitest, useful from the very first run.
          </Text>
          <CompareActions />
        </Reveal>

        <section className="mt-16 md:mt-24">
          <SectionHead
            eyebrow="Platform vs product"
            title="A dashboard, not a platform to configure"
          >
            The same test results, on your own infrastructure either way. One is an analytics
            platform you stand up and configure; the other is a dashboard that is useful the moment
            you push a run.
          </SectionHead>
          <Reveal>
            <MockPair
              competitor={<ReportPortalMock />}
              competitorCaption="ReportPortal: a capable analytics platform, but one you self-host and operate, with services, agents, and rules to configure."
            />
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Why Nijam" title="Why teams pick Nijam over ReportPortal">
            All the reporting you need for JavaScript and Python tests, with far less to stand up
            and nothing to configure before the first run.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 2, 3]} gap={5}>
              {REASONS.map((r) => (
                <ReasonCard key={r.title} {...r} />
              ))}
            </Grid>
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Feature by feature" title="How they compare for test reporting">
            Baseline is the open-source, self-hosted ReportPortal. Its ML auto-analysis and language
            breadth are real strengths, called out below.
          </SectionHead>
          <Reveal>
            <CompareTable
              competitorGlyph={<ReportPortalWordmark className="h-5" />}
              groups={GROUPS}
            />
          </Reveal>
          <FeatureLegend />
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead
            eyebrow="Playwright · pytest · Vitest"
            title="First-class for the frameworks you report"
          >
            Deep support for the three we focus on, ready to use without agents or dashboards to
            configure.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 1, 3]} gap={5}>
              {FRAMEWORKS.map((f) => (
                <FrameworkCard key={f.name} {...f} />
              ))}
            </Grid>
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Cost" title="Free either way, with less to operate">
            Neither tool has a license fee when you host it yourself. The bill for both is
            infrastructure and the time spent operating it, and Nijam asks for less of each.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 2]} gap={5} className="mx-auto max-w-4xl items-start">
              <CostCard
                header={<ReportPortalWordmark className="h-6" />}
                kicker="Open source + managed"
                rows={RP_COST}
              />
              <NijamCostCard kicker="Open source, a smaller stack" rows={NIJAM_COST} />
            </Grid>
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="FAQ" title="Questions teams ask us" />
          <Reveal className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible>
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-pretty text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </section>
      </main>

      <CTA
        title="Reporting without the platform to operate."
        description="Run Nijam next to your CI and get history, flaky ranking, and root cause for Playwright, pytest, and Vitest, from two containers and a database you already know how to run."
      />
    </>
  );
}
