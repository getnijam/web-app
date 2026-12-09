import { HugeiconsIcon } from '@hugeicons/react';
import { GoogleIcon, GithubIcon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import type { InstanceResponse } from '@/client';
import { apiBaseUrl } from '@/lib/api-base';

// These flows start on the API domain, so they are real top-level navigations
// (plain <a>, not SPA links). The browser hits the API's /start route, which
// redirects to the provider; the callback sets the session cookie and bounces back.

function oauthStartHref(provider: 'google' | 'github', next: string): string {
  return `${apiBaseUrl()}/v1/auth/oauth/${provider}/start?next=${encodeURIComponent(next)}`;
}

/** Where the "Continue with SSO" button goes. The API reads the provider from its env. */
function ssoStartHref(next: string): string {
  return `${apiBaseUrl()}/v1/auth/sso/start?next=${encodeURIComponent(next)}`;
}

/**
 * "Continue with Google / GitHub", one button per provider this instance has set up
 * (`oauth` from `GET /v1/instance`). Renders nothing when neither is. `next` is the
 * in-app path to land on after sign-in (the server validates it as a same-origin
 * relative path).
 */
export function OAuthButtons({
  providers,
  next = '/orgs',
}: {
  providers: { google: boolean; github: boolean };
  next?: string;
}) {
  if (!providers.google && !providers.github) return null;
  return (
    <Flex direction="col" gap={2.5}>
      {providers.google && (
        <Button asChild variant="outline" size="lg" className="w-full">
          <a href={oauthStartHref('google', next)} data-testid="oauth-google">
            <HugeiconsIcon icon={GoogleIcon} size={18} />
            Continue with Google
          </a>
        </Button>
      )}
      {providers.github && (
        <Button asChild variant="outline" size="lg" className="w-full">
          <a href={oauthStartHref('github', next)} data-testid="oauth-github">
            <HugeiconsIcon icon={GithubIcon} size={18} />
            Continue with GitHub
          </a>
        </Button>
      )}
    </Flex>
  );
}

/** "Continue with SSO", or "Continue with Okta" when the operator named the provider. */
export function SsoButton({
  providerName,
  next = '/orgs',
  primary = false,
}: {
  providerName: string | null;
  next?: string;
  /** The only way in (single sign-on is enforced), so it gets the primary look. */
  primary?: boolean;
}) {
  return (
    <Button asChild variant={primary ? 'default' : 'outline'} size="lg" className="w-full">
      <a href={ssoStartHref(next)} data-testid="login-sso">
        Continue with {providerName ?? 'SSO'}
      </a>
    </Button>
  );
}

/** The thin rule with a word in the middle that separates sign-in methods. */
export function AuthDivider({ label = 'or' }: { label?: string }) {
  return (
    <Flex align="center" gap={3}>
      <div className="h-px flex-1 bg-border" />
      <Text as="span" className="text-xs text-muted-foreground">
        {label}
      </Text>
      <div className="h-px flex-1 bg-border" />
    </Flex>
  );
}

/**
 * Every way in besides a password on this instance: single sign-on first, then the
 * social buttons, then a divider before the form. Renders nothing on an instance that
 * set up neither, so the form is not left under a stray "or".
 */
export function SignInOptions({ instance, next }: { instance: InstanceResponse; next: string }) {
  const { sso, oauth } = instance;
  if (!sso.enabled && !oauth.google && !oauth.github) return null;
  return (
    <Flex direction="col" gap={4}>
      <Flex direction="col" gap={2.5}>
        {sso.enabled && <SsoButton providerName={sso.providerName} next={next} />}
        <OAuthButtons providers={oauth} next={next} />
      </Flex>
      <AuthDivider label={sso.enabled ? 'or use your password' : 'or'} />
    </Flex>
  );
}
