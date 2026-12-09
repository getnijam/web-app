import { Link } from '@tanstack/react-router';
import { SELF_HOST_ROUTE } from '@/lib/routes';
import { DEPLOY_REPO_URL, SOURCE_URL } from '@/lib/cloud';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';
import { Reveal } from '../Reveal';
import { CodePanel } from './CodePanel';

// The quick start from the deploy repo, verbatim.
const DEPLOY_COMMANDS = `git clone ${DEPLOY_REPO_URL}
cd nijam
cp .env.example .env
docker compose up -d`;

const LIMITS_NOTE = `# .env, both optional. Unset means unlimited.
# MAX_TESTS_PER_MONTH=
# MAX_ORGS_PER_USER=`;

const REQUIREMENTS: { name: string; body: string }[] = [
  {
    name: 'Postgres',
    body: 'Bundled, or bring any Postgres 14 or newer. Migrations run on boot.',
  },
  {
    name: 'Storage bucket',
    body: 'Bundled, or bring S3, R2, GCS, or Azure Blob, for traces, screenshots, and video.',
  },
  {
    name: 'One env file',
    body: 'Limits are optional. Leave them unset and nothing is capped.',
  },
];

/**
 * "Open source. Yours to run." fold: what an instance needs on the left, the clone
 * and compose commands on the right. Sits directly under the hero, since running
 * your own instance is the primary path.
 */
export function OpenSource() {
  return (
    <section id="open-source" className="scroll-mt-24 border-t border-border bg-background">
      <Reveal className="mx-auto max-w-6xl px-6 py-24">
        <Grid cols={[1, 1, 2]} className="items-center gap-14">
          <Flex direction="col" gap={5} className="min-w-0">
            <Text as="h2" className="text-3xl font-bold tracking-tight text-balance">
              Open source. Yours to run.
            </Text>
            <Text className="max-w-lg text-base text-pretty text-muted-foreground">
              The API, the dashboard, and the reporters are all open source, and there is no paid
              tier behind them. Run Nijam next to your CI and nothing is capped: every test, every
              member, every feature.
            </Text>

            <Flex as="dl" direction="col" className="border-b border-border">
              {REQUIREMENTS.map((r) => (
                <Flex
                  key={r.name}
                  direction="col"
                  gap={1}
                  className="border-t border-border py-3.5 sm:flex-row sm:gap-4"
                >
                  <Text as="dt" className="shrink-0 text-sm font-semibold sm:w-42">
                    {r.name}
                  </Text>
                  <Text as="dd" className="text-sm text-muted-foreground">
                    {r.body}
                  </Text>
                </Flex>
              ))}
            </Flex>

            <Flex gap={3} wrap>
              <Button asChild size="lg">
                <Link to={SELF_HOST_ROUTE}>Read the deploy guide</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                  View source on GitHub
                </a>
              </Button>
            </Flex>
          </Flex>

          <CodePanel label="Terminal" code={DEPLOY_COMMANDS} comment={LIMITS_NOTE} />
        </Grid>
      </Reveal>
    </section>
  );
}
