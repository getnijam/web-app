import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ORG_INTEGRATIONS_GITHUB_ROUTE,
  ORG_INTEGRATIONS_GITLAB_ROUTE,
  ORG_INTEGRATIONS_SLACK_ROUTE,
  ORG_KEYS_MCP_ROUTE,
} from '@/lib/routes';
import { useMutation, useQuery } from '@tanstack/react-query';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiChat02Icon, ArrowRight01Icon, WebhookIcon } from '@hugeicons/core-free-icons';
import {
  getOrgSlackIntegrationOptions,
  installOrgSlackMutation,
  getOrgGithubIntegrationOptions,
  getOrgGitlabIntegrationOptions,
  installOrgGithubMutation,
  installOrgGitlabMutation,
} from '@/client/@tanstack/react-query.gen';
import { Card } from '@/components/ui/card';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingState } from '@/components/states/LoadingState';
import { ErrorState } from '@/components/states/ErrorState';
import { useIsOrgAdmin } from '@/hooks/use-org-role';
import { isApiError } from '@/lib/api-error';
import { notify } from '@/lib/notify';
import { cn } from '@/lib/utils';
import { SlackLogo } from './SlackLogo';
import { GitHubLogo } from './GitHubLogo';
import { GitLabLogo } from './GitLabLogo';
import { TeamsLogo } from './TeamsLogo';
import { DiscordLogo } from './DiscordLogo';
import { openExternal } from '@/lib/navigation';
import { notConfiguredLabel, type IntegrationProvider } from '@/lib/integration-setup';

const TRIGGER_SUMMARY: Record<string, string> = {
  every: 'every run',
  fail: 'runs with failures',
  failflaky: 'failures or flaky tests',
  regression: 'regressions',
};

const COMING_SOON = [
  {
    key: 'teams',
    name: 'Microsoft Teams',
    desc: 'Post run summaries into Teams channels.',
    logo: <TeamsLogo size={22} />,
  },
  {
    key: 'discord',
    name: 'Discord',
    desc: 'Send results to a Discord server channel.',
    logo: <DiscordLogo size={22} />,
  },
  {
    key: 'webhook',
    name: 'Webhooks',
    desc: 'POST run events as JSON to any HTTPS endpoint.',
    logo: <HugeiconsIcon icon={WebhookIcon} size={20} className="text-muted-foreground" />,
  },
];

interface Entry {
  key: IntegrationProvider;
  name: string;
  to: string;
  desc: string;
  connectedBlurb: string;
  logo: (size: number) => ReactNode;
  configured: boolean;
  connected: boolean;
  status: 'connected' | 'error' | null;
  connectLabel: string;
  connect: () => void;
  installing: boolean;
}

/** A whole-row link to an integration's page: a logo badge, the `title` line (name and
 *  a status tag) over a blurb, and a chevron. Used for connected integrations, and for
 *  ones this instance has not configured, whose page says what to do about it. */
function LinkCardRow({
  to,
  orgId,
  logo,
  title,
  children,
}: {
  to: string;
  orgId: string;
  logo: ReactNode;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <Flex
      as={Link}
      to={to}
      params={{ orgId } as never}
      align="center"
      gap={3.5}
      className="border-b border-border px-5 py-4 transition-colors last:border-b-0 hover:bg-accent"
    >
      <Flex
        as="span"
        align="center"
        justify="center"
        className="size-9 shrink-0 rounded-lg bg-muted"
      >
        {logo}
      </Flex>
      <Flex direction="col" gap={0.5} className="min-w-0 flex-1">
        <Flex align="center" gap={2} wrap>
          {title}
        </Flex>
        {children}
      </Flex>
      <HugeiconsIcon icon={ArrowRight01Icon} size={18} className="shrink-0 text-muted-foreground" />
    </Flex>
  );
}

/** One available/coming-soon integration row: a logo badge, then a title + description
 *  beside the action. On mobile the action drops below the text (starting after the
 *  badge) instead of squeezing it into a narrow column. */
function CardRow({
  icon,
  action,
  children,
}: {
  icon: ReactNode;
  action: ReactNode;
  children: ReactNode;
}) {
  return (
    <Flex
      align="start"
      gap={3.5}
      className="border-b border-border px-5 py-4 last:border-b-0 sm:items-center"
    >
      <Flex
        as="span"
        align="center"
        justify="center"
        className="size-9 shrink-0 rounded-lg bg-muted"
      >
        {icon}
      </Flex>
      <Flex
        direction="col"
        gap={3}
        className="min-w-0 flex-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <Flex direction="col" gap={0.5} className="min-w-0">
          {children}
        </Flex>
        <Flex align="center" className="shrink-0 self-start sm:self-auto">
          {action}
        </Flex>
      </Flex>
    </Flex>
  );
}

export function IntegrationsList({ orgId }: { orgId: string }) {
  const isAdmin = useIsOrgAdmin(orgId);
  const slack = useQuery(getOrgSlackIntegrationOptions({ path: { orgId } }));
  const github = useQuery(getOrgGithubIntegrationOptions({ path: { orgId } }));
  const gitlab = useQuery(getOrgGitlabIntegrationOptions({ path: { orgId } }));

  const slackInstall = useMutation({
    ...installOrgSlackMutation(),
    onSuccess: (res) => {
      openExternal(res.url);
    },
    onError: (err) =>
      notify.error("Couldn't connect Slack", {
        description: isApiError(err)
          ? err.error.message
          : 'Something went wrong. Please try again.',
      }),
  });
  const githubInstall = useMutation({
    ...installOrgGithubMutation(),
    onSuccess: (res) => {
      openExternal(res.url);
    },
    onError: (err) =>
      notify.error("Couldn't connect GitHub", {
        description: isApiError(err)
          ? err.error.message
          : 'Something went wrong. Please try again.',
      }),
  });

  const gitlabInstall = useMutation({
    ...installOrgGitlabMutation(),
    onSuccess: (res) => {
      openExternal(res.url);
    },
    onError: (err) =>
      notify.error("Couldn't connect GitLab", {
        description: isApiError(err)
          ? err.error.message
          : 'Something went wrong. Please try again.',
      }),
  });

  if (slack.isLoading || github.isLoading || gitlab.isLoading) return <LoadingState />;
  if (slack.error || !slack.data || github.error || !github.data || gitlab.error || !gitlab.data) {
    return (
      <ErrorState
        error={slack.error ?? github.error ?? gitlab.error}
        onRetry={() => {
          void slack.refetch();
          void github.refetch();
          void gitlab.refetch();
        }}
      />
    );
  }

  const slackData = slack.data;
  const githubData = github.data;
  const gitlabData = gitlab.data;
  const slackChannel = slackData.defaultChannel ? `#${slackData.defaultChannel.name}` : 'a channel';
  const slackSummary = TRIGGER_SUMMARY[slackData.triggerMode] ?? 'failures or flaky tests';

  const entries: Entry[] = [
    {
      key: 'slack',
      name: 'Slack',
      to: ORG_INTEGRATIONS_SLACK_ROUTE,
      desc: 'Post run summaries into your Slack channels.',
      connectedBlurb: `Posting ${slackSummary} to ${slackChannel} · ${slackData.teamName ?? ''}`,
      logo: (s) => <SlackLogo size={s} />,
      configured: slackData.configured,
      connected: slackData.connected,
      status: slackData.status,
      connectLabel: slackData.connected ? 'Reconnect' : 'Add to Slack',
      connect: () => slackInstall.mutate({ path: { orgId } }),
      installing: slackInstall.isPending,
    },
    {
      key: 'github',
      name: 'GitHub',
      to: ORG_INTEGRATIONS_GITHUB_ROUTE,
      desc: 'Post a PR check and results comment when tests run on a pull request.',
      connectedBlurb: githubData.accountLogin
        ? `Posting PR checks & comments · ${githubData.accountLogin}`
        : 'Posting PR checks & comments',
      logo: (s) => <GitHubLogo size={s} />,
      configured: githubData.configured,
      connected: githubData.connected,
      status: githubData.status,
      connectLabel: githubData.connected ? 'Reconnect' : 'Install GitHub App',
      connect: () => githubInstall.mutate({ path: { orgId } }),
      installing: githubInstall.isPending,
    },
    {
      key: 'gitlab',
      name: 'GitLab',
      to: ORG_INTEGRATIONS_GITLAB_ROUTE,
      desc: 'Post a commit status and results note when tests run on a merge request.',
      connectedBlurb: gitlabData.gitlabUsername
        ? `Posting statuses & MR notes · @${gitlabData.gitlabUsername}`
        : 'Posting statuses & MR notes',
      logo: (s) => <GitLabLogo size={s} />,
      configured: gitlabData.configured,
      connected: gitlabData.connected,
      status: gitlabData.status,
      connectLabel: gitlabData.connected ? 'Reconnect' : 'Connect GitLab',
      connect: () => gitlabInstall.mutate({ path: { orgId } }),
      installing: gitlabInstall.isPending,
    },
  ];

  const connected = entries.filter((e) => e.connected);
  const available = entries.filter((e) => !e.connected);

  const connectButton = (e: Entry) => {
    if (!isAdmin)
      return <Text className="text-sm text-muted-foreground">Ask an admin to connect.</Text>;
    return (
      <Button
        variant={e.connected ? 'outline' : 'default'}
        loading={e.installing}
        onClick={e.connect}
      >
        {e.logo(16)}
        {e.connectLabel}
      </Button>
    );
  };

  // An integration this instance has not configured is a state of the instance, not of
  // the org, so nobody can connect it from here: the whole row opens its page, which
  // explains it (and, for admins, links the operator guide and any registration help).
  const availableRow = (e: Entry) => {
    if (!e.configured) {
      return (
        <LinkCardRow
          key={e.key}
          to={e.to}
          orgId={orgId}
          logo={e.logo(22)}
          title={
            <>
              <Text as="span" className="text-sm font-semibold">
                {e.name}
              </Text>
              <Badge variant="outline">{notConfiguredLabel()}</Badge>
            </>
          }
        >
          <Text as="span" className="text-xs text-muted-foreground">
            {e.desc}
          </Text>
        </LinkCardRow>
      );
    }
    return (
      <CardRow key={e.key} icon={e.logo(22)} action={connectButton(e)}>
        <Text as="span" className="text-sm font-semibold">
          {e.name}
        </Text>
        <Text as="span" className="text-xs text-muted-foreground">
          {e.desc}
        </Text>
      </CardRow>
    );
  };

  return (
    <Flex direction="col" gap={6} className="mx-auto w-full max-w-5xl">
      <Flex direction="col" gap={1}>
        <Text variant="h1">Integrations</Text>
        <Text color="muted">
          Connect Nijam to the tools your team already lives in, Slack notifications, GitHub PR
          checks &amp; comments, GitLab statuses &amp; MR notes, and AI agents via MCP.
        </Text>
      </Flex>

      {connected.length > 0 && (
        <Flex direction="col" gap={2}>
          <Text
            as="span"
            className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
          >
            Connected
          </Text>
          <Card className="flex flex-col overflow-hidden">
            {connected.map((e) => (
              <LinkCardRow
                key={e.key}
                to={e.to}
                orgId={orgId}
                logo={e.logo(22)}
                title={
                  <>
                    <Text as="span" className="text-sm font-semibold">
                      {e.name}
                    </Text>
                    <Badge
                      variant={e.status === 'error' ? 'destructive' : 'secondary'}
                      className="gap-1"
                    >
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          e.status === 'error' ? 'bg-destructive' : 'bg-success',
                        )}
                      />
                      {e.status === 'error' ? 'Needs attention' : 'Connected'}
                    </Badge>
                  </>
                }
              >
                <Text as="span" className="truncate text-xs text-muted-foreground">
                  {e.connectedBlurb}
                </Text>
              </LinkCardRow>
            ))}
          </Card>
        </Flex>
      )}

      <Flex direction="col" gap={2}>
        <Text
          as="span"
          className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
        >
          Available
        </Text>
        <Card className="flex flex-col overflow-hidden">
          {available.map((e) => availableRow(e))}
          {/* The MCP server has no server-side connection state, the setup
              (a read key + a copy-paste command) lives on the keys page. */}
          <CardRow
            icon={<HugeiconsIcon icon={AiChat02Icon} size={20} className="text-muted-foreground" />}
            action={
              <Button asChild variant="outline">
                <Link to={ORG_KEYS_MCP_ROUTE} params={{ orgId } as never}>
                  Set up
                </Link>
              </Button>
            }
          >
            <Text as="span" className="text-sm font-semibold">
              MCP server
            </Text>
            <Text as="span" className="text-xs text-muted-foreground">
              Let AI agents query your runs, failures, history, flakiness, from any MCP-capable
              client.
            </Text>
          </CardRow>
          {COMING_SOON.map((c) => (
            <CardRow
              key={c.key}
              icon={c.logo}
              action={<Badge variant="outline">Coming soon</Badge>}
            >
              <Text as="span" className="text-sm font-semibold">
                {c.name}
              </Text>
              <Text as="span" className="text-xs text-muted-foreground">
                {c.desc}
              </Text>
            </CardRow>
          ))}
        </Card>
      </Flex>
    </Flex>
  );
}
