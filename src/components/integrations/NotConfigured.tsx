import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { IS_NIJAM_CLOUD } from '@/lib/cloud';
import {
  integrationSetupUrl,
  notConfiguredLabel,
  type IntegrationProvider,
} from '@/lib/integration-setup';

/**
 * Stands where an integration's connect button would be while the API reports
 * `configured: false`: this instance has no app registered for the provider. Nobody
 * can fix that from the dashboard. Whoever runs the instance registers the app and
 * sets its variables, so admins get a link to that guide (`showGuide`) and members
 * get the tag alone. The row's hint already says the integration is not configured,
 * so admins see the link without the tag, which would only repeat it at a smaller
 * size beside the button. nijam.dev users cannot set variables, so the hosted build
 * shows the plain "Not yet available" tag and no link.
 */
export function NotConfigured({
  provider,
  showGuide,
}: {
  provider: IntegrationProvider;
  showGuide: boolean;
}) {
  if (IS_NIJAM_CLOUD || !showGuide) {
    return <Badge variant="outline">{notConfiguredLabel()}</Badge>;
  }
  return (
    <Flex>
      <Button asChild variant="outline" size="sm">
        <a href={integrationSetupUrl(provider)} target="_blank" rel="noopener noreferrer">
          Setup guide
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
        </a>
      </Button>
    </Flex>
  );
}
