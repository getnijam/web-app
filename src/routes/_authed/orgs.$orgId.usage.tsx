import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { HugeiconsIcon } from '@hugeicons/react';
import { TestTube01Icon, UserMultiple02Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import type { InstanceResponse, UsageResponse } from '@/client';
import { getInstanceOptions, getOrgUsageOptions } from '@/client/@tanstack/react-query.gen';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LoadingState } from '@/components/states/LoadingState';
import { ErrorState } from '@/components/states/ErrorState';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { UsageMeter } from '@/components/usage/UsageMeter';
import { IS_NIJAM_CLOUD, SELF_HOSTING_DOCS_URL, SOURCE_URL } from '@/lib/cloud';
import { formatCount, formatCycleDate, pluralize, usagePercent, usageTone } from '@/lib/usage';
import { privateSeo } from '@/lib/seo';

export const Route = createFileRoute('/_authed/orgs/$orgId/usage')({
  head: () => privateSeo('Usage'),
  component: UsagePage,
});

function UsagePage() {
  const { orgId } = Route.useParams();
  const usage = useQuery(getOrgUsageOptions({ path: { orgId } }));
  const instance = useQuery(getInstanceOptions());

  const renderBody = () => {
    if (usage.isLoading || instance.isLoading) return <LoadingState />;
    if (usage.error || !usage.data)
      return <ErrorState error={usage.error} onRetry={() => usage.refetch()} />;
    if (instance.error || !instance.data)
      return <ErrorState error={instance.error} onRetry={() => instance.refetch()} />;
    return <UsageView usage={usage.data} instance={instance.data} />;
  };

  return (
    <Flex direction="col" gap={6} className="mx-auto w-full max-w-5xl">
      <Flex direction="col" gap={1}>
        <Text variant="h1">Usage</Text>
        <Text color="muted">
          Tests this organization has reported this cycle, and the limits set on this instance.
        </Text>
      </Flex>
      {renderBody()}
    </Flex>
  );
}

const COUNTING_RULE =
  'Every reported attempt counts, retries and shards included. Playwright, pytest, and Vitest tests all count the same.';

/** The sentence under the tests meter: what is left, or what happens at the limit. */
function testsHint(usage: UsageResponse): string {
  if (usage.limit === null) return `No limit on this instance. ${COUNTING_RULE}`;
  if (!usage.over) {
    return `${pluralize(usage.limit - usage.tests, 'test')} left this cycle. ${COUNTING_RULE}`;
  }
  const overshoot =
    usage.tests > usage.limit
      ? `The batch that crossed the limit was stored in full, which is why the count is above ${formatCount(usage.limit)}. `
      : '';
  return (
    `Limit reached. New results are paused until ${formatCycleDate(usage.resetsAt)}. ${overshoot}` +
    'Your CI is unaffected: tests still run, they are just not recorded here.'
  );
}

function membersHint(usage: UsageResponse): string {
  if (usage.pendingInvites === 0) return 'No member limit.';
  return `No member limit. ${pluralize(usage.pendingInvites, 'invitation')} pending.`;
}

function ssoLabel(instance: InstanceResponse): string {
  if (IS_NIJAM_CLOUD) return 'Self-hosted only';
  return instance.sso.enabled ? 'On' : 'Off';
}

/** Where the limits come from, said in the terms of the build the reader is on. */
function limitsFootnote(instance: InstanceResponse): string {
  if (IS_NIJAM_CLOUD) {
    return 'Limits come from how this instance is configured, not from a plan. There is nothing to upgrade and nothing to pay for.';
  }
  const source =
    "Limits come from this instance's environment: MAX_TESTS_PER_MONTH and MAX_ORGS_PER_USER.";
  const uncapped = instance.limits.testsPerMonth === null && instance.limits.orgsPerUser === null;
  return uncapped ? `${source} Both are unset here, so nothing is capped.` : source;
}

function LimitValue({ children }: { children: string }) {
  return (
    <Text as="span" className="text-sm font-medium">
      {children}
    </Text>
  );
}

function UsageView({ usage, instance }: { usage: UsageResponse; instance: InstanceResponse }) {
  const { limits } = instance;
  const capped = usage.limit !== null;
  const percent = usage.limit === null ? null : usagePercent(usage.tests, usage.limit);
  const testsValue =
    usage.limit === null
      ? formatCount(usage.tests)
      : `${formatCount(usage.tests)} / ${formatCount(usage.limit)}`;
  const cycleNote = capped
    ? `Resets ${formatCycleDate(usage.resetsAt)}`
    : `Counting since ${formatCycleDate(usage.periodStart)}`;

  return (
    <>
      <SettingsPanel
        title="This cycle"
        action={
          <Text as="span" className="shrink-0 text-sm text-muted-foreground">
            {cycleNote}
          </Text>
        }
      >
        <UsageMeter
          icon={TestTube01Icon}
          label="Tests reported"
          value={testsValue}
          percent={percent}
          tone={usageTone(percent ?? 0, usage.over)}
          hint={testsHint(usage)}
        />
        <UsageMeter
          icon={UserMultiple02Icon}
          label="Members"
          value={formatCount(usage.members)}
          percent={null}
          hint={membersHint(usage)}
        />
      </SettingsPanel>

      <SettingsPanel
        title="Limits on this instance"
        footer={
          <Text as="span" className="flex-1 text-xs text-pretty text-muted-foreground">
            {limitsFootnote(instance)}
          </Text>
        }
      >
        <SettingsRow label="Tests per organization">
          <LimitValue>
            {limits.testsPerMonth === null
              ? 'Unlimited'
              : `${formatCount(limits.testsPerMonth)} / month`}
          </LimitValue>
        </SettingsRow>
        <SettingsRow label="Organizations you can create">
          <LimitValue>
            {limits.orgsPerUser === null
              ? 'Unlimited'
              : `${formatCount(limits.orgsPerUser)} per account`}
          </LimitValue>
        </SettingsRow>
        <SettingsRow label="Members per organization">
          <LimitValue>Unlimited</LimitValue>
        </SettingsRow>
        <SettingsRow label="Single sign-on">
          <LimitValue>{ssoLabel(instance)}</LimitValue>
        </SettingsRow>
      </SettingsPanel>

      {IS_NIJAM_CLOUD && <SelfHostCallout />}
    </>
  );
}

const SELF_HOST_POINTS = [
  'No monthly test cap',
  'Unlimited organizations and members',
  'Runs and artifacts stay in your Postgres and bucket',
];

/** nijam.dev only: the way out of the sandbox limits is your own instance, not a plan. */
function SelfHostCallout() {
  return (
    <Card className="flex flex-col gap-4 border-primary/30 bg-primary/5 p-6">
      <Flex direction="col" gap={1}>
        <Text variant="h4">Run Nijam on your own infrastructure</Text>
        <Text color="muted" className="text-sm">
          Nijam is open source. Your own instance has no test limit and no organization limit.
        </Text>
      </Flex>
      <Flex direction="col" gap={2}>
        {SELF_HOST_POINTS.map((point) => (
          <Flex key={point} align="center" gap={2}>
            <HugeiconsIcon icon={Tick02Icon} size={16} className="shrink-0 text-primary" />
            <Text as="span" className="text-sm">
              {point}
            </Text>
          </Flex>
        ))}
      </Flex>
      <Text color="muted" className="text-xs">
        One Postgres database, one storage bucket, one env file.
      </Text>
      <Flex gap={3} wrap>
        <Button asChild>
          <a href={SELF_HOSTING_DOCS_URL} target="_blank" rel="noopener noreferrer">
            Read the self-hosting guide
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
            View source on GitHub
          </a>
        </Button>
      </Flex>
    </Card>
  );
}
