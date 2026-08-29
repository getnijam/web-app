import { createFileRoute } from '@tanstack/react-router';
import type { IconSvgElement } from '@hugeicons/react';
import {
  ServerStack01Icon,
  ChartBarStackedIcon,
  Bug01Icon,
  DashboardSquare01Icon,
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
import { AllureMock } from '@/components/compare/AllureMock';
import { CompareTable, type CompareGroup } from '@/components/compare/CompareTable';
import { AllureGlyph } from '@/components/compare/AllureGlyph';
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

export const Route = createFileRoute('/_marketing/compare/allure')({
  head: () =>
    seo({
      title: 'Nijam vs Allure Report',
      description:
        'Nijam vs Allure Report for test reporting. Both are free and open source. Allure generates a static report per run that you publish and retain from CI. Nijam is one instance you deploy that keeps cross-run history, flaky ranking, and team triage for Playwright, pytest, and Vitest.',
      path: '/compare/allure',
    }),
  component: CompareAllurePage,
});

// Baseline is Allure Report (the open-source reporter), not Allure TestOps (the
// paid hosted product). Both tools are free and self-run, so the honest comparison is
// the shape of the work: a publish pipeline in every repository, or one instance that
// keeps history for all of them. Claims are kept fair and non-absolute (Allure needs
// no server at all, and that row goes its way).
const GROUPS: CompareGroup[] = [
  {
    title: 'Setup & hosting',
    rows: [
      {
        feature: 'What it is',
        competitor: { text: 'An open-source report generator you run in CI' },
        nijam: { text: 'An open source dashboard you deploy once' },
      },
      {
        feature: 'Where reports live',
        competitor: { state: 'partial', text: 'A static HTML site you publish and host yourself' },
        nijam: { state: 'yes', text: 'In your instance, a link per run' },
      },
      {
        feature: 'What you run',
        competitor: { state: 'yes', text: 'No server, only static files' },
        nijam: { state: 'partial', text: 'Two containers, a Postgres, and a bucket' },
      },
      {
        feature: 'Onboarding',
        competitor: { state: 'partial', text: 'Adapter + generate step + publish/retain in CI' },
        nijam: { state: 'yes', text: 'Deploy once, then add the reporter per project' },
      },
      {
        feature: 'Maintenance',
        competitor: {
          state: 'partial',
          text: 'You own the generate, publish, and history pipeline',
        },
        nijam: { state: 'partial', text: 'You own one instance: update by pull and restart' },
      },
    ],
  },
  {
    title: 'History & trends',
    rows: [
      {
        feature: 'Cross-run history',
        competitor: { state: 'partial', text: 'Needs a history folder persisted across CI runs' },
        nijam: { state: 'yes', text: 'Every run and attempt kept automatically' },
      },
      {
        feature: 'Trends over time',
        competitor: { state: 'partial', text: 'Limited, only when history is wired up' },
        nijam: { state: 'yes', text: 'Built in across runs, branches, and PRs' },
      },
      {
        feature: 'Flaky detection',
        competitor: { state: 'partial', text: 'Manual flaky marks or config' },
        nijam: { state: 'yes', text: 'Auto-detected and ranked per test' },
      },
      {
        feature: 'Per-test history',
        competitor: { state: 'no', text: 'The report covers a single run' },
        nijam: { state: 'yes', text: 'Every run for a test on one page' },
      },
    ],
  },
  {
    title: 'Frameworks',
    rows: [
      {
        feature: 'Playwright',
        competitor: { state: 'yes', text: 'Adapter available' },
        nijam: { state: 'yes', text: 'First-class: attempts, shards, timeline' },
      },
      {
        feature: 'pytest',
        competitor: { state: 'yes', text: 'Adapter available' },
        nijam: { state: 'yes', text: 'First-class plugin' },
      },
      {
        feature: 'Vitest',
        competitor: { state: 'partial', text: 'Community / generic support' },
        nijam: { state: 'yes', text: 'First-class reporter' },
      },
      {
        feature: 'Playwright trace viewer',
        competitor: { state: 'no', text: 'Attaches files only' },
        nijam: { state: 'yes', text: 'Opens the native Playwright trace' },
      },
      {
        feature: 'Framework breadth',
        competitor: { state: 'yes', text: 'Adapters for many frameworks' },
        nijam: { state: 'partial', text: 'Focused on Playwright, pytest, Vitest' },
      },
    ],
  },
  {
    title: 'Collaboration',
    rows: [
      {
        feature: 'Accounts & orgs',
        competitor: { state: 'no', text: 'A static report, no accounts' },
        nijam: { state: 'yes', text: 'Orgs, members, and roles' },
      },
      {
        feature: 'Shareable links',
        competitor: { state: 'partial', text: 'Share the hosted static site' },
        nijam: { state: 'yes', text: 'A link per run, access-controlled' },
      },
      {
        feature: 'Slack / GitHub / GitLab',
        competitor: { state: 'no', text: 'Not built in' },
        nijam: { state: 'yes', text: 'PR/MR verdicts and Slack alerts' },
      },
      {
        feature: 'AI / MCP access',
        competitor: { state: 'no', text: 'None' },
        nijam: { state: 'yes', text: 'MCP server for agents' },
      },
    ],
  },
  {
    title: 'Cost & ops',
    rows: [
      {
        feature: 'License',
        competitor: { state: 'yes', text: 'Open source and free' },
        nijam: { state: 'yes', text: 'Open source and free, MIT' },
      },
      {
        feature: 'Hosted product',
        competitor: { state: 'partial', text: 'Allure TestOps, a paid enterprise product' },
        nijam: { state: 'partial', text: 'Sandbox only: 1,000 tests a month, one organization' },
      },
      {
        feature: 'Effort per pipeline',
        competitor: { state: 'no', text: 'Generate, publish, and history steps in each one' },
        nijam: { state: 'yes', text: 'One reporter in the test config' },
      },
      {
        feature: 'Best for',
        competitor: { text: 'Teams that want a free per-run report and will run the pipeline' },
        nijam: { text: 'Teams that want history and triage across runs and will run one service' },
      },
    ],
  },
];

const REASONS: { icon: IconSvgElement; tint: string; title: string; body: string }[] = [
  {
    icon: ServerStack01Icon,
    tint: 'bg-primary/15 text-primary',
    title: 'One instance, not a pipeline per repo',
    body: 'Allure gives you a static report to generate and publish from every pipeline. Nijam is deployed once: each project adds a reporter and its runs appear, a link per run, with no publish job to write.',
  },
  {
    icon: ChartBarStackedIcon,
    tint: 'bg-info/15 text-info',
    title: 'History without the glue',
    body: 'Allure trends need a history folder carried between CI runs, which is easy to get wrong. Nijam keeps every run and attempt in its database automatically, no pipeline plumbing.',
  },
  {
    icon: Bug01Icon,
    tint: 'bg-warning/15 text-warning',
    title: 'Flakiness, ranked',
    body: 'Allure flags a test as flaky only if you configure it. Nijam auto-detects flakiness and ranks it per test across every run, out of the box.',
  },
  {
    icon: DashboardSquare01Icon,
    tint: 'bg-primary/15 text-primary',
    title: 'A dashboard, not a file',
    body: 'Allure is one report per run. Nijam is a living dashboard across runs, branches, and PRs, so you can watch quality over time instead of opening one report at a time.',
  },
  {
    icon: AiChat02Icon,
    tint: 'bg-success/15 text-success',
    title: 'AI-ready via MCP',
    body: 'Point your agents at Nijam’s MCP server to ask about failures, flakiness, and history in plain language. A static Allure report has nothing to query.',
  },
  {
    icon: Wrench01Icon,
    tint: 'bg-info/15 text-info',
    title: 'Works out of the box',
    body: 'Accounts, organizations, PR checks, Slack alerts, and the trace viewer are part of the instance from the first boot. There is no generate step, no publishing job, and no history folder to manage.',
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

const ALLURE_COST = [
  'Allure Report is free and open source',
  'You host, publish, and retain reports yourself',
  'Hosted history means Allure TestOps (paid)',
  'The real cost is CI and ops time',
];
const NIJAM_COST = [
  'Open source under the MIT license, nothing to buy',
  'You run two containers, a Postgres, and a bucket',
  'History, flaky ranking, and accounts with no pipeline to build',
  'Hosted sandbox to try it: free, 1,000 tests a month, one organization',
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Does Nijam replace Allure Report?',
    a: 'For reporting across runs, yes. Allure Report is great at generating a per-run HTML report; a Nijam instance adds cross-run history, flaky ranking, and accounts without the CI plumbing. You can also keep generating Allure locally and use Nijam as the team dashboard.',
  },
  {
    q: 'Do I have to host anything?',
    a: 'Yes, in both cases. Allure produces a static site you publish and retain yourself, from every pipeline. Nijam is one instance you deploy once: two containers, a Postgres database, and a storage bucket. After that each project only adds a reporter, and history is kept automatically.',
  },
  {
    q: 'How do history and trends compare?',
    a: 'Allure trends rely on a history folder persisted across CI runs, which is easy to get wrong. Nijam stores every run and attempt automatically, so history and flakiness just work.',
  },
  {
    q: 'Are both free?',
    a: 'Yes. Allure Report is free and open source, and it is excellent for per-run reports; its hosted, team-oriented product is Allure TestOps, which is paid. Nijam is free and open source under the MIT license, with no paid product behind it. The hosted sandbox on nijam.dev is free too, capped at one organization and 1,000 tests a month.',
  },
  {
    q: 'Which frameworks are supported?',
    a: 'Playwright, pytest, and Vitest are first-class in Nijam. Allure supports more frameworks via adapters, so if you need that breadth today, Allure may fit better.',
  },
  {
    q: 'Can I use both?',
    a: 'Yes. Generate Allure locally when you want its report, and send your CI results to Nijam for history, flaky ranking, and triage.',
  },
];

function CompareAllurePage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        {/* hero */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <Text className="text-xs font-semibold tracking-wide text-primary uppercase">
            Comparison
          </Text>
          <Text as="h1" className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Nijam vs Allure Report
          </Text>
          <Text className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
            Allure Report is a great open-source way to turn a test run into a rich HTML report.
            Nijam is open source too: one instance you deploy that adds cross-run history, flaky
            ranking, and team triage for Playwright, pytest, and Vitest, with no report to generate,
            publish, or retain in each pipeline.
          </Text>
          <CompareActions />
        </Reveal>

        {/* product side-by-side */}
        <section className="mt-16 md:mt-24">
          <SectionHead eyebrow="One run vs every run" title="A dashboard, not a static file">
            Same test results. One is a report you generate and publish per run; the other is a
            living dashboard that remembers every run for you.
          </SectionHead>
          <Reveal>
            <MockPair
              competitor={<AllureMock />}
              competitorCaption="Allure Report: a polished static report for one run that you generate, publish, and host yourself, with history only if you wire it up."
            />
          </Reveal>
        </section>

        {/* why Nijam */}
        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Why Nijam" title="Why teams pick Nijam over Allure Report">
            Everything Allure gives you per run, plus history, flakiness, and accounts, without a
            publish pipeline in every repository.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 2, 3]} gap={5}>
              {REASONS.map((r) => (
                <ReasonCard key={r.title} {...r} />
              ))}
            </Grid>
          </Reveal>
        </section>

        {/* feature matrix */}
        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Feature by feature" title="How they compare for test reporting">
            Baseline is Allure Report, the open-source reporter, not the paid Allure TestOps
            product.
          </SectionHead>
          <Reveal>
            <CompareTable
              competitorName="Allure Report"
              competitorGlyph={<AllureGlyph className="size-5 shrink-0" />}
              groups={GROUPS}
            />
          </Reveal>
          <FeatureLegend />
        </section>

        {/* frameworks */}
        <section className="mt-20 md:mt-28">
          <SectionHead
            eyebrow="Playwright · pytest · Vitest"
            title="First-class for the frameworks you report"
          >
            Deep support for the three we focus on, with the history and flakiness that a per-run
            report can’t give you on its own.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 1, 3]} gap={5}>
              {FRAMEWORKS.map((f) => (
                <FrameworkCard key={f.name} {...f} />
              ))}
            </Grid>
          </Reveal>
        </section>

        {/* cost contrast */}
        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Cost" title="Free either way: a pipeline, or an instance">
            Allure Report and Nijam are both free and open source. With Allure the work is the CI
            pipeline around the report. With Nijam it is one small instance, and history comes with
            it.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 2]} gap={5} className="mx-auto max-w-4xl items-start">
              <CostCard
                header={
                  <>
                    <AllureGlyph className="size-6 shrink-0" />
                    <Text as="span" className="text-base font-semibold tracking-tight">
                      Allure Report
                    </Text>
                  </>
                }
                kicker="Open source + TestOps"
                rows={ALLURE_COST}
              />
              <NijamCostCard kicker="Open source, one instance" rows={NIJAM_COST} />
            </Grid>
          </Reveal>
        </section>

        {/* FAQ */}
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
        title="Give every test run a home."
        description="Deploy Nijam once and every pipeline reports into it, with cross-run history, flaky ranking, and triage for Playwright, pytest, and Vitest, and no publish step to build."
      />
    </>
  );
}
