// Maps an `?ssoError=<reason>` query param (set by the API's single sign-on routes
// when they bounce back to /login) to user-facing copy. Mirrors lib/oauth-error.ts.

const SSO_ERROR_MESSAGES: Record<string, string> = {
  unavailable: 'Single sign-on isn’t available right now. Please try again later.',
  denied: 'Sign-in was cancelled.',
  no_email: 'Your identity provider didn’t share an email address, so we couldn’t sign you in.',
  invalid: 'That sign-in link expired or was invalid. Please try again.',
  failed: 'We couldn’t sign you in with single sign-on. Please try again.',
};

/** Map an `?ssoError=` reason to user-facing copy, or null when absent. */
export function ssoErrorMessage(reason: string | undefined): string | null {
  if (!reason) return null;
  return SSO_ERROR_MESSAGES[reason] ?? SSO_ERROR_MESSAGES.failed!;
}
