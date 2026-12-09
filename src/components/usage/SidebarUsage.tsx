import { Link } from '@tanstack/react-router';
import { ORG_USAGE_ROUTE } from '@/lib/routes';
import { useQuery } from '@tanstack/react-query';
import { getOrgUsageOptions } from '@/client/@tanstack/react-query.gen';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { formatCount, usagePercent, usageTone, type MeterTone } from '@/lib/usage';

const INDICATOR: Record<MeterTone, string> = {
  default: '',
  warning: '[&_[data-slot=progress-indicator]]:bg-warning',
  danger: '[&_[data-slot=progress-indicator]]:bg-destructive',
};

/**
 * The small "Tests this month" meter in the sidebar footer. Shown only when this
 * instance sets a monthly test limit; an instance with no limit has nothing to watch,
 * so it renders nothing. Links to the Usage page.
 */
export function SidebarUsage({ orgId, onNavigate }: { orgId: string; onNavigate?: () => void }) {
  const { data } = useQuery({
    ...getOrgUsageOptions({ path: { orgId } }),
    enabled: Boolean(orgId),
    staleTime: 60_000,
  });

  if (!data || data.limit === null) return null;

  const percent = usagePercent(data.tests, data.limit);

  return (
    <Flex
      as={Link}
      to={ORG_USAGE_ROUTE}
      params={{ orgId } as never}
      onClick={onNavigate}
      direction="col"
      gap={1.5}
      className="rounded-md px-2 py-2 transition-colors hover:bg-sidebar-accent"
      data-testid="sidebar-usage"
    >
      <Flex align="center" justify="between" gap={2}>
        <Text as="span" className="text-xs text-muted-foreground">
          Tests this month
        </Text>
        <Text as="span" className="font-mono text-xs text-muted-foreground">
          {formatCount(data.tests)} / {formatCount(data.limit)}
        </Text>
      </Flex>
      <Progress value={percent} className={cn('h-1.5', INDICATOR[usageTone(percent, data.over)])} />
    </Flex>
  );
}
