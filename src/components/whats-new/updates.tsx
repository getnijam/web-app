import type { ReactNode } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { BubbleChatIcon, OpenSourceIcon, ShieldBanIcon } from '@hugeicons/core-free-icons';
import { GitHubLogo } from '@/components/integrations/GitHubLogo';
import { GitLabLogo } from '@/components/integrations/GitLabLogo';
import {
  ORG_INTEGRATIONS_GITHUB_ROUTE,
  ORG_INTEGRATIONS_GITLAB_ROUTE,
  ORG_PROJECTS_ROUTE,
} from '@/lib/routes';

/**
 * One section of an update's full write-up. Every field is optional so a section can be a
 * lead paragraph, a titled block, a bullet list, or any combination, without the renderer
 * needing to branch on a section "kind".
 */
export interface UpdateSection {
  heading?: string;
  body?: string;
  bullets?: string[];
}

export interface Update {
  id: string;
  title: string;
  /** Plain calendar day (yyyy-mm-dd) the update shipped. Drives the order and the shown date. */
  date: string;
  /** Short category chip, e.g. "Integration". */
  tag: string;
  /** The one-liner shown in the list; the sections carry the full explanation. */
  summary: string;
  /** Rendered at the size the surface asks for (list badge vs detail header). */
  icon: (size: number) => ReactNode;
  sections: UpdateSection[];
  /** Where the update lives in the app. Always an org-scoped route; the sheet fills in orgId. */
  cta?: { label: string; to: string };
}

/**
 * The changelog, newest first. Hard-coded on purpose for now: there are a handful of entries,
 * they change on release cadence (not at runtime), and shipping them as data keeps the sheet
 * dumb. When this outgrows a file, swap this module for a query, the `Update` shape is the
 * contract the sheet renders and nothing else reads it.
 *
 * Dates are the released-on days; update them alongside the entry.
 */
/** How long a shipped update keeps its "New" treatment, opened or not. */
const NEW_FOR_DAYS = 30;

/**
 * Entries carry plain calendar days. Parsing "2026-08-26" on its own is treated as UTC
 * midnight, which lands on the previous day west of UTC, so anchor them at midday.
 */
export function updateShippedAt(update: Update): Date {
  return new Date(`${update.date}T12:00:00Z`);
}

/**
 * Whether an update is still recent enough to be flagged as new. Paired with the seen
 * state by the callers, so an update that was never opened stops shouting once it has
 * stopped being news, rather than pulsing at the user forever.
 */
export function isRecentUpdate(update: Update): boolean {
  const age = Date.now() - updateShippedAt(update).getTime();
  return age <= NEW_FOR_DAYS * 24 * 60 * 60 * 1000;
}

export const UPDATES: Update[] = [
  {
    id: 'open-source',
    title: 'Nijam is open source',
    date: '2026-12-09',
    tag: 'Product',
    summary: 'MIT licensed, free to run on your own infrastructure, with nothing to buy.',
    icon: (size) => (
      <HugeiconsIcon icon={OpenSourceIcon} size={size} strokeWidth={1.8} className="text-primary" />
    ),
    sections: [
      {
        body: 'Nijam is now open source under the MIT license: the API, the dashboard, and the reporters. There is no paid tier behind them and nothing to buy. Every feature is in the same repositories, with no gate.',
      },
      {
        heading: 'Run your own instance',
        bullets: [
          'Two containers, the API and the dashboard, in front of your own Postgres and your own storage bucket.',
          'No limits unless you set them: unlimited tests, organizations, and members.',
          'Single sign-on through your own identity provider, set in the env file.',
          'Runs, traces, and video stay on your infrastructure.',
        ],
      },
      {
        heading: 'nijam.dev is now a hosted sandbox',
        body: 'The hosted service stays free, as a place to see Nijam working on your own suite. It is the same build with two limits set.',
        bullets: [
          '1,000 test results per organization each month. A test result is one reported attempt, so retries and shards count.',
          'One organization per account, with unlimited members.',
          'Every feature except single sign-on.',
          'At the limit, reporting pauses and resumes at the next monthly cycle. It never fails your CI.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'Plans and payments are gone. Nobody is charged for anything.',
          'Storing data in your own cloud from nijam.dev, verified domains, and per-organization single sign-on settings have been removed. Running your own instance replaces all three.',
          'History on nijam.dev does not move to your own instance. There is no export or import, so a new instance starts empty.',
        ],
      },
    ],
  },
  {
    id: 'test-quarantine',
    title: 'Quarantine a known-bad test',
    date: '2026-08-31',
    tag: 'Platform',
    summary: 'Park a flaky test so its failures stop marking runs as failed.',
    icon: (size) => (
      <HugeiconsIcon icon={ShieldBanIcon} size={size} strokeWidth={1.8} className="text-info" />
    ),
    sections: [
      {
        body: 'Nijam already told you which tests were flaky. Acting on it meant editing a skip into the repo, which needs a pull request, stops the test running, and never gets revisited. Quarantine moves that decision into Nijam, where it stays visible and reversible.',
      },
      {
        heading: 'What changes',
        bullets: [
          'A run is no longer marked as failed when its only failures are quarantined, and it shows as a pass across your run history.',
          'The check we post to GitHub or GitLab stays green, which may unblock the pull request if your team has it set as required.',
          'Slack stops paging you for it: the fail and regression triggers no longer fire when nothing blocking broke.',
          'A run with one real failure and one quarantined failure is still a failure. Quarantine subtracts, it does not silence.',
        ],
      },
      {
        heading: 'Nothing is hidden',
        body: 'Every surface that goes green because of a quarantine says so and names the tests: the pull request check and comment, the GitLab commit status, and the run itself, which renders as green but not clean rather than as a plain pass. Any member can see the full list, even though only admins can change it.',
      },
      {
        heading: 'It keeps running, on purpose',
        body: 'A quarantined test still runs and still records results. A test that stops running can never prove it is healthy again, so this is what lets Nijam tell you that something has passed 14 runs in a row and is ready to come out. That prompt is the difference between a ledger and a graveyard. It also means there is nothing to change in your reporter, and it works the same for Playwright, pytest, and Vitest.',
      },
      {
        heading: 'Where to find it',
        body: 'Quarantine a test from the run file view, the test explorer, the flaky list, the failing list, or the test detail page. The full list, with who quarantined each test and how it has behaved since, lives under Test explorer, Quarantined. Organization admins only, since it changes whether future runs are recorded as failures.',
      },
    ],
    cta: { label: 'Open your projects', to: ORG_PROJECTS_ROUTE },
  },
  {
    id: 'in-product-feedback',
    title: 'Send feedback',
    date: '2026-08-30',
    tag: 'Product',
    summary: 'Report a bug or an idea from any screen, screenshot attached.',
    icon: (size) => (
      <HugeiconsIcon icon={BubbleChatIcon} size={size} strokeWidth={1.8} className="text-primary" />
    ),
    sections: [
      {
        body: 'There is now a feedback button in the top bar, and a second one inside any dialog or drawer you have open. It takes a screenshot of the page the moment you click, before the form appears, so you can report something without having to describe where you were standing.',
      },
      {
        heading: 'What you get',
        bullets: [
          'A screenshot of exactly what you were looking at, captured before the form covers it.',
          'The button follows you into dialogs and drawers, so you can report a problem with the thing actually in front of you.',
          'Bug, idea, or anything else. The note carries the page, project, and run you were on, so there is no back and forth about which screen you meant.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'The screenshot is optional. Remove it in the form and only your note is sent.',
          'API keys, two-factor secrets, and recovery codes are blanked out of the screenshot before it leaves your browser.',
          'Nothing leaves the page until you press Send.',
        ],
      },
    ],
  },
  {
    id: 'gitlab-integration',
    title: 'GitLab integration',
    date: '2026-08-26',
    tag: 'Integration',
    summary: 'Commit statuses and merge request notes for every run.',
    icon: (size) => <GitLabLogo size={size} />,
    sections: [
      {
        body: 'Nijam now reports into GitLab the way it already reports into GitHub. Connect your organization once, link each Nijam project to its GitLab project, and every run that belongs to a merge request writes its result back where the change is being reviewed.',
      },
      {
        heading: 'What you get',
        bullets: [
          'A commit status on the pipeline commit, so a failing suite is visible on the merge request without opening Nijam.',
          'A merge request note carrying the run summary, updated in place on every rerun instead of piling up new notes.',
          'Statuses and notes are independent toggles, so you can post one, both, or neither.',
        ],
      },
      {
        heading: 'Getting started',
        body: 'Sign in with GitLab from Integrations, then link each Nijam project to its GitLab project in its own integration settings. Nijam posts as the GitLab user that connected it, so it needs access to the projects your pipelines run for.',
      },
      {
        heading: 'Good to know',
        bullets: [
          'GitLab has no scope for statuses and notes alone, so it asks for api access. Connecting as a service account keeps that grant narrow.',
          'Nijam only ever writes commit statuses and merge request notes.',
          'gitlab.com today. Self-managed instances are a later addition.',
        ],
      },
    ],
    cta: { label: 'Set up GitLab', to: ORG_INTEGRATIONS_GITLAB_ROUTE },
  },
  {
    id: 'github-integration',
    title: 'GitHub integration',
    date: '2026-06-10',
    tag: 'Integration',
    summary: 'A status check and a results comment on every pull request.',
    icon: (size) => <GitHubLogo size={size} />,
    sections: [
      {
        body: 'Install the Nijam GitHub App on the repositories your pipelines run for, and every run that belongs to a pull request reports back on the pull request itself.',
      },
      {
        heading: 'What you get',
        bullets: [
          'A pull request status check that fails when the suite fails, so a broken run blocks the merge the way the rest of your CI does.',
          'A results comment with the run summary, edited in place on every rerun.',
          'Both are independent toggles, and the app only ever sees the repositories you pick.',
        ],
      },
      {
        heading: 'Getting started',
        body: 'Install the app from Integrations, then link each Nijam project to its repository in its own integration settings.',
      },
    ],
    cta: { label: 'Set up GitHub', to: ORG_INTEGRATIONS_GITHUB_ROUTE },
  },
];
