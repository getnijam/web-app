import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { apiBaseUrl } from '@/lib/api-base';
import { slackAppRegistrationUrl } from '@/lib/integration-setup';
import { SlackLogo } from './SlackLogo';

/** What the operator sets in `.env` once the app exists. */
const SLACK_APP_VARIABLES = ['SLACK_CLIENT_ID', 'SLACK_CLIENT_SECRET'];

/**
 * Shown to org admins on a self-hosted instance while Slack is not configured. The
 * button opens Slack's "Create an app" dialog with Nijam's manifest: this API's OAuth
 * callback as the redirect URL and the bot scopes Nijam uses. Slack rejects plain HTTP
 * redirect URLs, so an instance whose API is not on HTTPS gets that explanation in
 * place of the button. The app's client ID and secret then go in the instance's
 * `.env`, so nothing here is sent to or stored by the API.
 */
export function SlackAppRegistration() {
  const apiUrl = apiBaseUrl();

  function renderCreateAction() {
    if (!apiUrl.startsWith('https://')) {
      return (
        <Text className="text-sm text-muted-foreground md:text-right">
          Slack only accepts HTTPS redirect URLs. Put the API on a domain with TLS first.
        </Text>
      );
    }
    return (
      <Flex>
        {/* The label is long, so let it wrap instead of overflowing a phone screen. */}
        <Button asChild className="h-auto min-h-8 shrink py-1.5 whitespace-normal">
          <a href={slackAppRegistrationUrl(apiUrl)} target="_blank" rel="noopener noreferrer">
            <SlackLogo size={16} />
            Create the Slack app on Slack
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
          </a>
        </Button>
      </Flex>
    );
  }

  return (
    <SettingsPanel title="Create a Slack app">
      <SettingsRow
        label="Create the app"
        hint="Opens Slack's Create an app dialog with this instance's redirect URL and the bot scopes Nijam needs filled in. Pick the workspace that will own the app, then create it. To connect other workspaces too, turn on public distribution under Manage Distribution afterwards."
      >
        {renderCreateAction()}
      </SettingsRow>
      <SettingsRow
        label="Set the variables"
        hint="On the app's Basic Information page, copy the Client ID and Client Secret into the instance's .env, then run docker compose up -d. Slack also needs SECRET_ENCRYPTION_KEY set. The values live only there: the dashboard does not store them."
      >
        {SLACK_APP_VARIABLES.map((name) => (
          <Badge key={name} variant="outline" className="font-mono">
            {name}
          </Badge>
        ))}
      </SettingsRow>
    </SettingsPanel>
  );
}
