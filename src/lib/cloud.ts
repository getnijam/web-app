/**
 * Which build this is. `VITE_NIJAM_CLOUD=true` is set only on the nijam.dev build. It
 * turns on the marketing site, the compare pages, the legal pages and the "deploy your
 * own" prompts. Every other build (a self-hosted instance) leaves it unset: `/` goes to
 * sign-in and the logo reads "Nijam".
 *
 * Inlined at build time like every `VITE_*` value, so it is the same on the server
 * render and in the browser.
 */
export const IS_NIJAM_CLOUD = import.meta.env.VITE_NIJAM_CLOUD === 'true';

/** The deploy repo: compose file, `.env.example` and the deploy guide. What people clone. */
export const DEPLOY_REPO_URL = 'https://github.com/getnijam/nijam';

/** Where the code is: the GitHub organization with the API, the dashboard and the reporters. */
export const SOURCE_URL = 'https://github.com/getnijam';

/** The self-hosting deploy guide on the docs site. */
export const SELF_HOSTING_DOCS_URL = 'https://docs.nijam.dev/self-hosting/deploy/';

/**
 * The operator guide for the Slack app, GitHub App and GitLab application an instance
 * has to register before those integrations can be connected. Each provider has its
 * own section (`#slack`, `#github`, `#gitlab`).
 */
export const INTEGRATIONS_SETUP_DOCS_URL = 'https://docs.nijam.dev/self-hosting/integrations/';
