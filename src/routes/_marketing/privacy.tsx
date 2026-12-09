import { createFileRoute, Link } from '@tanstack/react-router';
import { TERMS_ROUTE } from '@/lib/routes';
import { LegalLayout, Section, P, Bullets } from '@/components/legal/LegalLayout';
import { seo } from '@/lib/seo';
import { SUPPORT_EMAIL } from '@/lib/constants';

export const Route = createFileRoute('/_marketing/privacy')({
  head: () =>
    seo({
      title: 'Privacy Policy',
      description: 'How Nijam collects, uses, and protects your data.',
      path: '/privacy',
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="December 9, 2026"
      intro={
        <>
          This Privacy Policy explains what information Nijam collects when you use the dashboard at
          nijam.dev, the Nijam API, and the <code className="font-mono">@nijam/pw-reporter</code>{' '}
          package, how we use it, and the choices you have. We aim to collect only what we need to
          run a test-analytics service, and nothing more. This policy covers the hosted service. If
          you run the open source Nijam software on your own infrastructure, you operate that
          instance and control the data in it.
        </>
      }
      ctaTitle="Your tests, your data, your dashboard"
      ctaDescription="Nijam only reads the results your CI already uploads, connect a project and see it working in minutes."
    >
      <Section title="1. Information we collect">
        <P>
          <strong className="font-semibold text-foreground">
            Account &amp; organization data.
          </strong>{' '}
          Your name, email address, password (stored only as a hash, see Security), and optional
          profile picture; and your organization’s name, optional logo, members, and invitations.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Test &amp; run data you send.</strong>{' '}
          When your CI reports to Nijam we receive test results and run metadata, test names and
          file paths, pass/fail status, durations, retries, error messages, and CI context such as
          commit SHA, branch, run identifiers, and the commit author’s name and email.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Source &amp; artifacts.</strong> By
          default, the reporter also uploads your test source files and any artifacts your test
          configuration produces, on Playwright, traces, screenshots, and videos (pytest and Vitest
          have no traces), so they can be shown in the dashboard. You can turn off source uploads by
          setting <code className="font-mono">uploadSource: false</code> in the reporter, and you
          control which artifacts exist through your test configuration.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Usage data.</strong> Counts of test
          results ingested, to apply the monthly limit of the hosted service. Nijam is free: we
          don’t take payments, and we don’t collect or store payment details.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Technical data.</strong> A session
          cookie to keep you signed in, and basic server logs (e.g. request metadata) used for
          security and reliability. Your theme preference is stored locally in your browser, not on
          our servers.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Feedback you send.</strong> If you send
          feedback from the dashboard, we store your note, the page you were on (its path and any
          project or run ID in it), your window size, theme, and browser user agent, and, unless you
          remove it before sending, a screenshot of what was on your screen. Fields that show a new
          API key, a two-factor secret, or recovery codes are hidden in the screenshot. The note is
          sent to the Nijam team by Slack and email, and the screenshot link in it expires after 7
          days.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Integrations you connect.</strong> If
          you sign in with Google or GitHub, we receive basic profile information (email, name, and
          avatar) from that provider. If you connect the Nijam GitHub App, we store the installation
          identifier, the connected account, and the repositories you grant, and we receive
          pull-request and commit metadata for the runs we post checks and comments on. If you
          connect GitLab, we store your GitLab user ID and username and an encrypted access token
          and refresh token. GitLab has no narrower permission that can post statuses and notes, so
          the token has the <code className="font-mono">api</code> scope, which can read and write
          every project your GitLab account can reach. Nijam uses it only to list your project names
          in its settings and, for the projects you turn it on for, to post a commit status and a
          merge request note for each run. If you connect Slack, we store the workspace and channel
          you select plus an encrypted bot token. If you point an AI agent at Nijam over MCP, the
          test data it requests is returned to that agent and its model provider.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Single sign-on (SSO).</strong> SSO is
          not offered on the hosted service, so we don’t receive data from your identity provider.
          On an instance you run yourself, SSO is configured by you and that data stays in your
          instance.
        </P>
      </Section>

      <Section title="2. How we use your information">
        <Bullets
          items={[
            'to provide the Service, store your runs and produce history, flakiness detection, and analytics;',
            'to authenticate you, secure accounts, enforce usage limits, and prevent abuse;',
            'to send transactional email (verification, password reset, organization invitations);',
            'to power the integrations you enable, posting run checks and comments to GitHub, commit statuses and merge request notes to GitLab, notifications to Slack, and answering MCP queries made with read keys;',
            'to read and act on feedback you send us from the dashboard;',
            'to operate, debug, and improve the Service and keep it reliable.',
          ]}
        />
        <P>We do not sell your personal data, and we don’t use it for third-party advertising.</P>
      </Section>

      <Section title="3. Service providers (sub-processors)">
        <P>
          We share data with a small set of providers that help us run Nijam, only as needed to
          deliver the Service:
        </P>
        <Bullets
          items={[
            'Resend, sending transactional email;',
            'Neon, managed PostgreSQL database hosting;',
            'Cloudflare R2, storage for artifacts (traces, screenshots, videos) and uploaded images;',
            'Vercel and Railway, hosting for the web app and API;',
            'Slack, delivering run notifications to your workspace if you connect it, and feedback you send to ours;',
            'GitHub, posting checks and pull-request comments via the Nijam GitHub App, if you connect it;',
            'GitLab, posting commit statuses and merge request notes, if you connect it;',
            'Better Stack, error monitoring and diagnostics, with personal data scrubbed before it is sent.',
          ]}
        />
        <P>
          When you sign in with Google or GitHub, or connect Slack, the GitHub App, or GitLab, you
          also share data with those providers under their own terms. And if you connect an AI agent
          over MCP, the test data it queries is sent to that agent and its model provider, both
          chosen and controlled by you, not by Nijam.
        </P>
        <P>
          We may also disclose information if required by law or to protect the rights, safety, and
          security of Nijam, our users, or the public.
        </P>
      </Section>

      <Section title="4. Data retention">
        <P>
          Run history and artifacts are kept until you delete the project or organization they
          belong to; there is no fixed retention window, and we don’t delete them on a schedule.
          Account and organization data is kept while your account is active. If you delete your
          account, we delete or anonymize your data, except where we must retain limited records to
          meet legal obligations.
        </P>
      </Section>

      <Section title="5. Security">
        <Bullets
          items={[
            'Passwords are hashed with argon2id; verification, reset, session, and ingest tokens are stored only as SHA-256 hashes, never in plaintext.',
            'Data is encrypted in transit over HTTPS.',
            'Artifact storage is private; files are served only through short-lived, signed URLs.',
            'Secret keys come in two kinds, write-only ingestion keys and read-only read keys; each is shown once at creation and stored only as a SHA-256 hash.',
          ]}
        />
        <P>
          No system is perfectly secure, but we work to protect your data and to limit access to it.
          Please keep your own credentials and ingest keys safe.
        </P>
      </Section>

      <Section title="6. Cookies & local storage">
        <P>
          We use a single essential cookie to keep you signed in. We don’t use third-party
          advertising or cross-site tracking cookies. Your theme preference (light/dark/system) is
          stored in your browser’s local storage under the key{' '}
          <code className="font-mono">nijam-theme</code> and never leaves your device.
        </P>
      </Section>

      <Section title="7. Your rights & choices">
        <P>
          Depending on where you live, you may have rights to access, correct, export, or delete
          your personal data, and to object to or restrict certain processing. You can update your
          profile and manage your organizations in the app, control source/artifact uploads in the
          reporter, and request deletion by contacting us. We’ll respond consistent with applicable
          law.
        </P>
      </Section>

      <Section title="8. International transfers">
        <P>
          Nijam and its providers may process and store data in countries other than your own. Where
          required, we rely on appropriate safeguards for such transfers.
        </P>
      </Section>

      <Section title="9. Children">
        <P>
          Nijam isn’t directed to children and isn’t intended for anyone under 16. We don’t
          knowingly collect personal data from children; if you believe a child has provided us
          data, contact us and we’ll delete it.
        </P>
      </Section>

      <Section title="10. Changes to this policy">
        <P>
          We may update this Privacy Policy from time to time. We’ll revise the “Last updated” date
          above and, for material changes, take reasonable steps to notify you. Your continued use
          of the Service after an update means you accept the revised policy.
        </P>
      </Section>

      <Section title="11. Contact">
        <P>
          Questions about your privacy or this policy? Email us at{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
          . See also our{' '}
          <Link to={TERMS_ROUTE} className="text-primary underline-offset-4 hover:underline">
            Terms of Service
          </Link>
          .
        </P>
      </Section>
    </LegalLayout>
  );
}
