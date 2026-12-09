import { INTEGRATIONS_SETUP_DOCS_URL, IS_NIJAM_CLOUD } from '@/lib/cloud';

/** The integrations that need an app registered by whoever runs the instance. */
export type IntegrationProvider = 'slack' | 'github' | 'gitlab';

/** The operator guide, opened at this provider's section. */
export function integrationSetupUrl(provider: IntegrationProvider): string {
  return `${INTEGRATIONS_SETUP_DOCS_URL}#${provider}`;
}

/** GitHub's limit on the length of a GitHub App's name. */
const GITHUB_APP_NAME_MAX_LENGTH = 34;

/** What the app's page on GitHub says it does. */
const GITHUB_APP_DESCRIPTION =
  'Posts a check and a test results comment on pull requests whose tests report to Nijam.';

/**
 * GitHub's "New GitHub App" form, filled in for this instance through the URL
 * parameters in GitHub's "Registering a GitHub App using URL parameters": a
 * description, the dashboard as the homepage, the API's setup route as the Setup
 * URL, no OAuth on install, no webhook, private to its owner, and only the
 * permissions Nijam uses.
 * With `githubOrg` the app is registered on that GitHub organization, otherwise on
 * the personal account of whoever opens the link.
 *
 * The link only fills in the form. The operator creates the app, generates its
 * private key and sets the app's variables in `.env`; nothing reaches the API.
 */
export function githubAppRegistrationUrl({
  apiUrl,
  dashboardUrl,
  githubOrg,
}: {
  apiUrl: string;
  dashboardUrl: string;
  githubOrg: string;
}): string {
  const org = githubOrg.trim();
  const base = org
    ? `https://github.com/organizations/${encodeURIComponent(org)}/settings/apps/new`
    : 'https://github.com/settings/apps/new';
  // App names are unique across GitHub, so suggest one that names this instance.
  // The operator can change it on the form.
  const name = `Nijam for ${org || new URL(dashboardUrl).hostname}`
    .slice(0, GITHUB_APP_NAME_MAX_LENGTH)
    .trim();
  const params = new URLSearchParams({
    name,
    description: GITHUB_APP_DESCRIPTION,
    url: dashboardUrl,
    setup_url: `${apiUrl}/v1/integrations/github/setup`,
    setup_on_update: 'true',
    request_oauth_on_install: 'false',
    public: 'false',
    webhook_active: 'false',
    checks: 'write',
    pull_requests: 'write',
    metadata: 'read',
  });
  return `${base}?${params.toString()}`;
}

/**
 * The line a "not connected" panel shows while the API reports `configured: false`.
 * On an instance someone runs, that means its operator has not registered the app
 * yet, so say so. nijam.dev users cannot act on that, so the hosted build keeps the
 * plain wording.
 */
export function notConfiguredHint(name: string): string {
  if (IS_NIJAM_CLOUD) return `${name} isn't available yet.`;
  return `${name} is not configured on this instance yet. The person who runs the instance sets it up.`;
}
