import type { ReactNode } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { IS_NIJAM_CLOUD } from '@/lib/cloud';
import { integrationSetupUrl, type IntegrationProvider } from '@/lib/integration-setup';

/**
 * Stands where an integration's connect button would be while the API reports
 * `configured: false`: this instance has no app registered for the provider. Nobody
 * can fix that from the dashboard. Whoever runs the instance registers the app and
 * sets its variables, so admins get a link to that guide (`showGuide`), and members
 * see the tag alone. nijam.dev users cannot set variables, so the hosted build shows
 * the plain "Not yet available" tag and no link. `action` sits before the guide link
 * for admins, e.g. the way to the page that helps register the GitHub App.
 */
export function NotConfigured({
  provider,
  showGuide,
  action,
}: {
  provider: IntegrationProvider;
  showGuide: boolean;
  action?: ReactNode;
}) {
  if (IS_NIJAM_CLOUD) return <Badge variant="outline">Not yet available</Badge>;
  return (
    <Flex align="center" gap={2} wrap>
      <Badge variant="outline">Not configured on this instance</Badge>
      {showGuide && action}
      {showGuide && (
        <Button asChild variant="outline" size="sm">
          <a href={integrationSetupUrl(provider)} target="_blank" rel="noopener noreferrer">
            Setup guide
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
          </a>
        </Button>
      )}
    </Flex>
  );
}
