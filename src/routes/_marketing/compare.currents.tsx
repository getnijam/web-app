import { createFileRoute } from '@tanstack/react-router';
import type { IconSvgElement } from '@hugeicons/react';
import {
  DatabaseIcon,
  CloudServerIcon,
  Coins01Icon,
  ShieldKeyIcon,
  Target01Icon,
  AiChat02Icon,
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
import { CurrentsMock } from '@/components/compare/CurrentsMock';
import { CompareTable, type CompareGroup } from '@/components/compare/CompareTable';
import { CurrentsGlyph } from '@/components/compare/CurrentsGlyph';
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

export const Route = createFileRoute('/_marketing/compare/currents')({
  head: () =>
    seo({
      title: 'Nijam vs Currents',
      description:
        'Nijam vs Currents for test reporting. Currents is a hosted dashboard for Playwright and Cypress results and orchestration. Nijam reports Playwright, pytest, and Vitest runs and is open source, so the whole product runs in your own cloud with nothing metered.',
      path: '/compare/currents',
    }),
  component: CompareCurrentsPage,
});

// Currents is the closest real peer: a strong hosted results + orchestration cloud for
// Playwright and Cypress. The honest framing leads with the two places Nijam is genuinely
// different, the whole product runs in your cloud and nothing is metered, and gives
// Currents its due where it wins (Cypress, orchestration, a roomier free hosted tier).
const GROUPS: CompareGroup[] = [
  {
    title: 'Data ownership (your own instance)',
    rows: [
      {
        feature: 'Your own database',
        competitor: { state: 'no', text: 'Results stored on Currents' },
        nijam: { state: 'yes', text: 'Runs live in your own Postgres' },
      },
      {
        feature: 'Your own storage',
        competitor: { state: 'no', text: 'Artifacts stored on Currents' },
        nijam: { state: 'yes', text: 'Traces and video in your S3, GCS, or Azure bucket' },
      },
      {
        feature: 'Data residency & compliance',
        competitor: { state: 'partial', text: 'Their infrastructure and regions' },
        nijam: { state: 'yes', text: 'The whole product runs in your cloud' },
      },
      {
        feature: 'No lock-in',
        competitor: { state: 'partial', text: 'Export via their API' },
        nijam: { state: 'yes', text: 'Open source, and it is already your database' },
      },
    ],
  },
  {
    title: 'Cost',
    rows: [
      {
        feature: 'Model',
        competitor: { state: 'partial', text: 'Usage-based on test results' },
        nijam: { state: 'yes', text: 'Open source, no paid tier' },
      },
      {
        feature: 'Predictable cost',
        competitor: { state: 'no', text: 'Scales with every result recorded' },
        nijam: { state: 'yes', text: 'Your own infrastructure, nothing billed by us' },
      },
      {
        feature: 'Volume',
        competitor: { state: 'partial', text: 'Counts every test result' },
        nijam: { state: 'yes', text: 'Unlimited on your own instance' },
      },
      {
        feature: 'Free hosted tier',
        competitor: { state: 'yes', text: 'Free tier with limits' },
        nijam: { state: 'partial', text: 'Sandbox only: 1,000 tests a month, one organization' },
      },
    ],
  },
  {
    title: 'Frameworks',
    rows: [
      {
        feature: 'Playwright',
        competitor: { state: 'yes', text: 'First-class' },
        nijam: { state: 'yes', text: 'First-class: attempts, shards, timeline' },
      },
      {
        feature: 'Cypress',
        competitor: { state: 'yes', text: 'First-class (Cypress heritage)' },
        nijam: { state: 'no', text: 'Not supported' },
      },
      {
        feature: 'pytest',
        competitor: { state: 'no', text: 'Not a focus' },
        nijam: { state: 'yes', text: 'First-class plugin' },
      },
      {
        feature: 'Vitest',
        competitor: { state: 'partial', text: 'Via a generic reporter' },
        nijam: { state: 'yes', text: 'First-class reporter' },
      },
    ],
  },
  {
    title: 'Insight & platform',
    rows: [
      {
        feature: 'Flaky detection',
        competitor: { state: 'yes', text: 'Yes' },
        nijam: { state: 'yes', text: 'Auto-detected and ranked per test' },
      },
      {
        feature: 'Orchestration',
        competitor: { state: 'yes', text: 'Parallelizes across machines' },
        nijam: { state: 'no', text: 'Reporting only, not a runner' },
      },
      {
        feature: 'Playwright trace viewer',
        competitor: { state: 'partial', text: 'Links artifacts' },
        nijam: { state: 'yes', text: 'Opens the native Playwright trace' },
      },
      {
        feature: 'AI / MCP access',
        competitor: { state: 'no', text: 'None' },
        nijam: { state: 'yes', text: 'MCP server for agents' },
      },
    ],
  },
];

// Weighted to the two things this comparison is about: the whole product runs in your
// cloud, and there is no meter on it.
const REASONS: { icon: IconSvgElement; tint: string; title: string; body: string }[] = [
  {
    icon: CloudServerIcon,
    tint: 'bg-primary/15 text-primary',
    title: 'The whole product, in your cloud',
    body: 'Nijam is open source. The API, the dashboard, the database, and the bucket all run on infrastructure you control. With Currents, results sit on their cloud.',
  },
  {
    icon: DatabaseIcon,
    tint: 'bg-info/15 text-info',
    title: 'Your runs, your database',
    body: 'Every run and project lives in your own Postgres, and traces, screenshots, and video go to your own S3, Google Cloud Storage, or Azure bucket. Nothing is copied to us.',
  },
  {
    icon: Coins01Icon,
    tint: 'bg-success/15 text-success',
    title: 'No meter, no bill',
    body: 'Currents meters the number of test results you record. Nijam has no paid tier: your own instance has no test limit, and the only cost is the infrastructure it runs on.',
  },
  {
    icon: ShieldKeyIcon,
    tint: 'bg-primary/15 text-primary',
    title: 'Data residency, handled',
    body: 'Because your test data stays in infrastructure you control, residency and compliance stop being a vendor question and become a setting you own.',
  },
  {
    icon: Target01Icon,
    tint: 'bg-warning/15 text-warning',
    title: 'Beyond Playwright',
    body: 'First-class pytest and Vitest support, not just Playwright, so unit, component, and Python suites land in the same history, flakiness, and failure views.',
  },
  {
    icon: AiChat02Icon,
    tint: 'bg-info/15 text-info',
    title: 'AI-ready via MCP',
    body: 'Point your agents at Nijam’s MCP server to ask about failures, flakiness, and history in plain language, right from your editor or CI.',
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

const CU_COST = [
  'Usage-based: billed on test results per month',
  'Fully hosted, your data lives on Currents',
  'Strong for Cypress and Playwright orchestration',
  'No bring-your-own-cloud option',
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the biggest difference between Nijam and Currents?',
    a: 'Where the product runs and what it costs. Currents is fully hosted and meters the number of test results you record. Nijam is open source under the MIT license: you run the whole product on your own infrastructure, every run and artifact stays in your own Postgres and storage, and there is no paid tier.',
  },
  {
    q: 'Can I keep my test data in my own cloud?',
    a: 'Yes. A Nijam instance you deploy keeps runs and projects in your own Postgres and artifacts in your own S3, Google Cloud Storage, or Azure bucket, along with your accounts and organizations. Currents is a hosted service, so your data stays on their infrastructure.',
  },
  {
    q: 'How does the cost compare?',
    a: 'Currents is usage-based on test results, so cost scales with volume. Nijam is free and open source: there is nothing to buy, your own instance has no test or member limit, and the only cost is the Postgres, the bucket, and the compute you run it on.',
  },
  {
    q: 'Does Nijam support Cypress?',
    a: 'No. Nijam is first-class for Playwright, pytest, and Vitest. Currents has deep Cypress support and Playwright orchestration, so if Cypress is central to your suite, Currents is a strong fit there.',
  },
  {
    q: 'Does Nijam run or parallelize my tests?',
    a: 'No. Nijam is a reporting and analytics layer, it reads the results your CI already produces and never executes or orchestrates your tests. Currents also does orchestration (parallelization across machines). You can run Nijam alongside any runner or CI setup.',
  },
  {
    q: 'Is there a hosted version to try first?',
    a: 'Yes. The hosted sandbox on nijam.dev is free for one organization and 1,000 tests a month, enough to see your own suite in it. It is a place to look, not the product: your own instance has no limits.',
  },
];

function CompareCurrentsPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Text className="text-xs font-semibold tracking-wide text-primary uppercase">
            Comparison
          </Text>
          <Text as="h1" className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Nijam vs Currents
          </Text>
          <Text className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
            Currents is a hosted dashboard for Playwright and Cypress results and orchestration.
            Nijam reports Playwright, pytest, and Vitest runs and is open source, so the data and
            the instance can both be yours.
          </Text>
          <CompareActions />
        </Reveal>

        <section className="mt-16 md:mt-24">
          <SectionHead eyebrow="Hosted vs your cloud" title="Two ways to hold your test data">
            Currents keeps your results and artifacts on its cloud and meters usage. Nijam runs on
            your infrastructure, with the very same data in your own Postgres and storage bucket.
          </SectionHead>
          <Reveal>
            <MockPair
              competitor={<CurrentsMock />}
              competitorCaption="Currents: a hosted results + orchestration dashboard for Playwright and Cypress, with usage metered on the number of test results you record."
            />
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Why Nijam" title="Own your data, and the instance it lives on">
            The two reasons teams move from a hosted dashboard to Nijam: the whole product runs in
            their own cloud, and nothing about it is metered.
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
          <SectionHead eyebrow="Feature by feature" title="How they compare">
            Currents is genuinely strong at Cypress and orchestration, which is why those rows go
            its way. On data ownership and cost, the story flips.
          </SectionHead>
          <Reveal>
            <CompareTable
              competitorName="Currents"
              competitorGlyph={<CurrentsGlyph className="size-5 shrink-0 text-currents" />}
              groups={GROUPS}
            />
          </Reveal>
          <FeatureLegend />
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead eyebrow="Cost" title="Metered usage, or open source and yours">
            Currents bills on the test results you record. Nijam has no bill: it is open source, and
            your own instance runs on infrastructure you already pay for.
          </SectionHead>
          <Reveal>
            <Grid cols={[1, 2]} gap={5} className="mx-auto max-w-4xl items-start">
              <CostCard
                header={
                  <>
                    <CurrentsGlyph className="size-6 shrink-0 text-currents" />
                    <Text as="span" className="text-base font-semibold tracking-tight">
                      Currents
                    </Text>
                  </>
                }
                kicker="Usage-based, fully hosted"
                rows={CU_COST}
              />
              <NijamCostCard />
            </Grid>
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <SectionHead
            eyebrow="Playwright · pytest · Vitest"
            title="First-class for the frameworks you automate"
          >
            Real reporters and plugins for the three we focus on, so results flow in without an API
            mapping to build.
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
        title="Keep your test data where you can see it."
        description="Report your Playwright, pytest, and Vitest runs with flakiness, retries, and traces, and keep every run and artifact in your own Postgres and bucket, on an instance you run."
      />
    </>
  );
}
