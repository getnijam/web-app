import { INTEGRATIONS_SETUP_DOCS_URL, IS_NIJAM_CLOUD } from '@/lib/cloud';

/** The integrations that need an app registered by whoever runs the instance. */
export type IntegrationProvider = 'slack' | 'github' | 'gitlab';

/** The operator guide, opened at this provider's section. */
export function integrationSetupUrl(provider: IntegrationProvider): string {
  return `${INTEGRATIONS_SETUP_DOCS_URL}#${provider}`;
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
