import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { apiBaseUrl } from '@/lib/api-base';
import { slackAppRegistrationUrl } from '@/lib/integration-setup';
import { cn } from '@/lib/utils';
import { SlackLogo } from './SlackLogo';

/** What the operator sets in `.env` once the app exists. */
const SLACK_APP_VARIABLES = ['SLACK_CLIENT_ID', 'SLACK_CLIENT_SECRET'];

/** The label is long, so let it wrap instead of overflowing a phone screen. */
const CREATE_BUTTON_CLASS = 'h-auto min-h-8 shrink py-1.5 whitespace-normal';

/**
 * Shown to org admins on a self-hosted instance while Slack is not configured. The
 * button opens Slack's "Create an app" dialog with Nijam's manifest: this API's OAuth
 * callback as the redirect URL and the bot scopes Nijam uses. Slack rejects plain HTTP
 * redirect URLs, so while the API is not on HTTPS the button is disabled and its
 * tooltip says why. The app's client ID and secret then go in the instance's `.env`,
 * so nothing here is sent to or stored by the API.
 */
export function SlackAppRegistration() {
  const apiUrl = apiBaseUrl();

  const createLabel = (
    <>
      <SlackLogo size={16} />
      Create the Slack app on Slack
      <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
    </>
  );

  function renderCreateAction() {
    if (!apiUrl.startsWith('https://')) {
      return (
        <Flex>
          <Tooltip>
            <TooltipTrigger asChild>
              {/* span wrapper: a disabled button doesn't emit the hover events the tooltip needs */}
              <span className="min-w-0" tabIndex={0}>
                <Button disabled className={cn(CREATE_BUTTON_CLASS, 'pointer-events-none')}>
                  {createLabel}
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>
              Slack only accepts HTTPS redirect URLs. Put the API on a domain with TLS first.
            </TooltipContent>
          </Tooltip>
        </Flex>
      );
    }
    return (
      <Flex>
        <Button asChild className={CREATE_BUTTON_CLASS}>
          <a href={slackAppRegistrationUrl(apiUrl)} target="_blank" rel="noopener noreferrer">
            {createLabel}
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
