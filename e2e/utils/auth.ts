import { expect, type Page } from '@playwright/test';

/** The password every account these helpers create is given. */
export const E2E_PASSWORD = 'e2e-Passw0rd!verify';

/**
 * Where login can land. A first-time account (no `lastOrgId`) gets the org picker at
 * `/orgs`; a returning one is sent straight into its last org at
 * `/orgs/<id>/projects`. Matches both, and nothing else.
 */
const LANDING_URL = /\/orgs(\/|$|\?)/;

/**
 * Log in with an email + password, both on one form.
 *
 * On success the app lands **either** on the org picker (`/orgs`) or straight in the
 * account's last-opened org (`/orgs/<id>/projects`), decided by `users.last_org_id`
 * in `login.tsx`. Waiting on `/orgs` alone made this helper self-poisoning: the very
 * first run left a `lastOrgId` behind, so every run after it timed out waiting for a
 * picker the app had already skipped.
 */
export async function login(page: Page, email: string, password: string): Promise<void> {
  await submitLogin(page, email, password);
  await page.waitForURL(LANDING_URL);
}

/**
 * Fill the login form and submit, without asserting what happens next. Split out of
 * `login` so the rejected path can reuse it: the steps are the same either way, and
 * only the expected outcome differs.
 */
export async function submitLogin(page: Page, email: string, password: string): Promise<void> {
  await page.goto('/login');
  // Email and password are one step. The form renders once the instance settings
  // have loaded, so fill() auto-waits for it to appear.
  await page.getByTestId('login-email').fill(email);
  await page.getByTestId('login-password').fill(password);
  await page.getByTestId('login-submit').click();
}

/**
 * Submit a login that should NOT succeed, and assert it was refused.
 *
 * Also asserts the message does not name the reason. The API answers an unknown email
 * and a wrong password identically (INVALID_CREDENTIALS) so the form cannot be used to
 * discover whether an address has an account; a copy change that started distinguishing
 * them would quietly undo that, and this is where it gets caught.
 */
export async function expectLoginRejected(
  page: Page,
  email: string,
  password: string,
): Promise<void> {
  await submitLogin(page, email, password);
  await expect(page.getByText(/invalid|incorrect|check your details/i)).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByText(/no account|not found|does not exist|unregistered/i)).toBeHidden();
  await expect(page).toHaveURL(/\/login/);
}

/**
 * Submit the signup form and confirm it was accepted.
 *
 * The rate limiter is the reason this is a helper. It is in-memory and per IP, so a few
 * consecutive runs against the same API exhaust it, and the form then simply stays put.
 * Asserting "Check your inbox" alone reports that as `element(s) not found`, which sends
 * you looking at selectors instead of at a 429. Race the two outcomes and name the real
 * one.
 */
export async function submitSignup(
  page: Page,
  name: string,
  email: string,
  password = E2E_PASSWORD,
): Promise<void> {
  await page.goto('/signup');
  await page.getByTestId('signup-name').fill(name);
  await page.getByTestId('signup-email').fill(email);
  await page.getByTestId('signup-password').fill(password);
  await page.getByTestId('signup-submit').click();

  const accepted = page.getByText('Check your inbox');
  const rejected = page.getByText(/too many attempts/i);
  await expect(accepted.or(rejected)).toBeVisible({ timeout: 15_000 });
  if (await rejected.isVisible()) {
    throw new Error(
      'Signup was rate limited (429). The API limiter is in-memory and per IP: restart ' +
        'the API to clear it, or wait a few minutes between runs.',
    );
  }
}

/** Delete the signed-in account. */
export async function deleteAccount(page: Page, email: string, password: string): Promise<void> {
  await page.goto('/profile/danger');
  await page.getByRole('button', { name: 'Delete my account' }).click();
  await page.locator('#delete-confirm').fill(email);
  await page.locator('#delete-password').fill(password);
  await page.getByRole('button', { name: 'Delete account', exact: true }).click();
  await page.waitForURL(/\/(login|)$/, { timeout: 15_000 });
}
