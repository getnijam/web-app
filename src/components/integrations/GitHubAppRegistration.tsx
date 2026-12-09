import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Input } from '@/components/ui/input';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { apiBaseUrl } from '@/lib/api-base';
import { githubAppRegistrationUrl } from '@/lib/integration-setup';
import { GitHubLogo } from './GitHubLogo';

/** What the operator sets in `.env` once the app exists. */
const GITHUB_APP_VARIABLES = ['GITHUB_APP_ID', 'GITHUB_APP_SLUG', 'GITHUB_APP_PRIVATE_KEY'];

/**
 * Shown to org admins on a self-hosted instance while GitHub is not configured. The
 * button opens GitHub's "New GitHub App" form already filled in with this instance's
 * addresses and the permissions Nijam needs; the organization field only picks which
 * GitHub account the form opens on. The app's id, slug and private key then go in the
 * instance's `.env`, so nothing here is sent to or stored by the API.
 */
export function GitHubAppRegistration() {
  const [githubOrg, setGithubOrg] = useState('');
  if (typeof window === 'undefined') return null;

  const registrationUrl = githubAppRegistrationUrl({
    apiUrl: apiBaseUrl(),
    dashboardUrl: window.location.origin,
    githubOrg,
  });

  return (
    <SettingsPanel title="Register a GitHub App">
      <SettingsRow
        label="GitHub organization"
        hint="Optional. The app is set to install only on the account that owns it, so name the organization that owns your repositories. Leave it empty to use your personal account."
      >
        <Input
          value={githubOrg}
          onChange={(e) => setGithubOrg(e.target.value)}
          placeholder="your-org"
          aria-label="GitHub organization"
          autoComplete="off"
          spellCheck={false}
        />
      </SettingsRow>
      <SettingsRow
        label="Create the app"
        hint="Opens GitHub's New GitHub App form with this instance's Setup URL, homepage and permissions filled in. Check the name, then create the app."
      >
        <Flex>
          {/* The label is long, so let it wrap instead of overflowing a phone screen. */}
          <Button asChild className="h-auto min-h-8 shrink py-1.5 whitespace-normal">
            <a href={registrationUrl} target="_blank" rel="noopener noreferrer">
              <GitHubLogo size={16} />
              Register the GitHub App on GitHub
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2} />
            </a>
          </Button>
        </Flex>
      </SettingsRow>
      <SettingsRow
        label="Set the variables"
        hint="On the new app's page, generate a private key. Put the App ID, the slug from the app's public link and the key in the instance's .env, then run docker compose up -d. They live only there: the dashboard does not store them."
      >
        {GITHUB_APP_VARIABLES.map((name) => (
          <Badge key={name} variant="outline" className="font-mono">
            {name}
          </Badge>
        ))}
      </SettingsRow>
    </SettingsPanel>
  );
}
