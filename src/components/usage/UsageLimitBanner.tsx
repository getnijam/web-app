import { Link } from '@tanstack/react-router';
import { ORG_USAGE_ROUTE } from '@/lib/routes';
import { useQuery } from '@tanstack/react-query';
import { HugeiconsIcon } from '@hugeicons/react';
import { Alert02Icon } from '@hugeicons/core-free-icons';
import { getOrgUsageOptions } from '@/client/@tanstack/react-query.gen';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useShellNav } from '@/components/shell/use-shell-nav';
import { IS_NIJAM_CLOUD, SELF_HOSTING_DOCS_URL } from '@/lib/cloud';
import { formatCount, formatCycleDate } from '@/lib/usage';

/**
 * A bar pinned to the bottom of the dashboard while the current organization is at
 * this instance's monthly test limit, so nobody wonders why new runs stopped showing
 * up. Renders nothing outside an org, without a limit, or below it.
 */
export function UsageLimitBanner() {
  const { orgId } = useShellNav();
  const { data } = useQuery({
    ...getOrgUsageOptions({ path: { orgId } }),
    enabled: Boolean(orgId),
    staleTime: 60_000,
  });

  if (!orgId || !data?.over || data.limit === null) return null;

  return (
    <Flex
      align="center"
      justify="center"
      gap={3}
      wrap
      className="shrink-0 border-t border-destructive/30 bg-destructive/10 px-6 py-3 text-center"
      data-testid="usage-limit-banner"
    >
      <Flex align="center" gap={2.5} className="min-w-0">
        <HugeiconsIcon
          icon={Alert02Icon}
          size={18}
          strokeWidth={1.9}
          className="shrink-0 text-destructive"
        />
        <Text as="span" className="text-sm font-medium text-pretty text-foreground">
          This organization has used its {formatCount(data.limit)} tests for this cycle. New results
          are paused until {formatCycleDate(data.resetsAt)}.
          {IS_NIJAM_CLOUD && (
            <Text as="span" className="font-normal text-muted-foreground">
              {' '}
              Your own instance has no limit.
            </Text>
          )}
        </Text>
      </Flex>
      {IS_NIJAM_CLOUD ? (
        <Button asChild size="sm">
          <a href={SELF_HOSTING_DOCS_URL} target="_blank" rel="noopener noreferrer">
            Self-hosting guide
          </a>
        </Button>
      ) : (
        <Button asChild size="sm" variant="outline">
          <Link to={ORG_USAGE_ROUTE} params={{ orgId }}>
            View usage
          </Link>
        </Button>
      )}
    </Flex>
  );
}
