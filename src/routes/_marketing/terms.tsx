import { createFileRoute, Link } from '@tanstack/react-router';
import { PRIVACY_ROUTE } from '@/lib/routes';
import { LegalLayout, Section, P, Bullets } from '@/components/legal/LegalLayout';
import { seo } from '@/lib/seo';
import { SUPPORT_EMAIL } from '@/lib/constants';

export const Route = createFileRoute('/_marketing/terms')({
  head: () =>
    seo({
      title: 'Terms of Service',
      description:
        'The terms governing your use of the hosted Nijam service at nijam.dev. The Nijam software itself is open source under the MIT license.',
      path: '/terms',
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="December 9, 2026"
      intro={
        <>
          These Terms of Service (“Terms”) govern your access to and use of the hosted Nijam
          service: the test-analytics dashboard at nijam.dev and the Nijam API behind it (together,
          the “Service”). The Nijam software itself is open source under the MIT license; if you run
          it on your own infrastructure, that license applies and these Terms do not. By creating an
          account or using the Service, you agree to these Terms. If you’re using Nijam on behalf of
          an organization, you’re agreeing on its behalf.
        </>
      }
      ctaTitle="Ready to put your test results to work?"
      ctaDescription="Point your CI at Nijam and turn the results you already produce into flakiness detection and failure analytics, no agents, no re-runs."
    >
      <Section title="1. The Service">
        <P>
          Nijam is a read-only reporting layer for Playwright, pytest, and Vitest. It ingests the
          test results your CI already produces (runs, test outcomes, timings, and optional
          artifacts) and turns them into history, flakiness detection, and failure analytics. Nijam
          never executes or re-runs your tests.
        </P>
        <P>
          The Service is a hosted sandbox: the same open source software, run by us and offered free
          of charge within the limits in section 7, so you can try Nijam on your own test suite. You
          can also run the software yourself, without those limits, under its license.
        </P>
      </Section>

      <Section title="2. Eligibility & accounts">
        <Bullets
          items={[
            'You must be at least 16 years old and able to form a binding contract to use the Service.',
            'You’re responsible for the information you provide, for keeping your credentials and secret keys (both ingestion and read keys) secure, and for all activity under your account and those keys.',
            'Notify us promptly at the contact below if you suspect unauthorized use of your account or keys.',
          ]}
        />
      </Section>

      <Section title="3. Organizations & members">
        <P>
          Projects, runs, and data belong to an organization. Every member of an organization can
          access and act on that organization’s data; there are no per-member roles. The person who
          creates an organization is responsible for who they invite. On the Service, an account can
          create one organization.
        </P>
      </Section>

      <Section title="4. Acceptable use">
        <P>You agree not to:</P>
        <Bullets
          items={[
            'use the Service for anything unlawful, or upload data you don’t have the right to share;',
            'upload content (including test source files) that infringes others’ rights or contains others’ personal data without a lawful basis;',
            'attempt to breach, probe, or disrupt the Service, circumvent usage limits or authentication, or access data that isn’t yours;',
            'resell, sublicense, or provide the Service to third parties except as permitted, or scrape it in bulk;',
            'send malware or use the Service to store or transmit unlawful or harmful material.',
          ]}
        />
      </Section>

      <Section title="5. Your content, integrations & API access">
        <P>
          You retain all rights to the data you send to Nijam, test results, run metadata, and,
          unless you disable source uploads, your test source files and any artifacts your
          configuration produces (on Playwright: traces, screenshots, and videos). You grant Nijam a
          limited license to host, process, and display that data solely to operate and provide the
          Service to you.
        </P>
        <P>
          You access the API with two kinds of{' '}
          <strong className="font-semibold text-foreground">secret keys</strong>: write-only
          ingestion keys (<code className="font-mono">nij_sk_…</code>) that send runs from your CI,
          and read-only read keys (<code className="font-mono">nij_rk_…</code>) that let AI agents
          query your data over MCP. You’re responsible for keeping these keys safe and for all
          activity under them, and you should revoke any key from the dashboard immediately if it
          may be exposed.
        </P>
        <P>
          You may connect optional integrations. When you install the{' '}
          <strong className="font-semibold text-foreground">Nijam GitHub App</strong> or connect{' '}
          <strong className="font-semibold text-foreground">GitLab</strong> or{' '}
          <strong className="font-semibold text-foreground">Slack</strong>, you authorize Nijam to
          post run checks, commit statuses, pull-request comments, merge request notes, and
          notifications on your behalf, and your use of those platforms stays governed by their own
          terms. When you point an{' '}
          <strong className="font-semibold text-foreground">AI agent</strong> at Nijam over MCP, you
          control what you connect, and the data you expose to it is sent to that agent and its
          model provider; you’re responsible for that choice. You can disconnect any integration or
          revoke a key at any time.
        </P>
        <P>
          <strong className="font-semibold text-foreground">Single sign-on (SSO)</strong> is not
          offered on the Service. It is part of the open source software and is configured by
          whoever operates an instance.
        </P>
        <P>
          The Nijam software, meaning the API, the dashboard, and the reporters (including{' '}
          <code className="font-mono">@nijam/pw-reporter</code>), is open source under the MIT
          license; your use of the software, including running it on your own infrastructure, is
          governed by that license.
        </P>
      </Section>

      <Section title="6. No fees">
        <Bullets
          items={[
            'The Service is free. There are no plans, no subscriptions, and no paid features.',
            'We don’t take payments, and we don’t ask for or store payment details. No payment processor is involved.',
            'The open source software is also free to use under the MIT license. If you run it yourself, you’re responsible for your own infrastructure and its costs.',
            'We may change the limits of the Service with reasonable notice.',
          ]}
        />
      </Section>

      <Section title="7. Usage limits & fair use">
        <P>
          The Service is limited to 1,000 test results per organization in each monthly cycle and to
          one organization per account. A test result is one reported attempt, so retries and shards
          count, and Playwright, pytest, and Vitest count the same. When an organization reaches the
          limit, ingestion pauses until its next cycle starts; a cycle starts each month on the day
          the organization was created, at midnight UTC. Hitting the limit never fails your CI, the
          reporter logs a warning and continues. We may also apply reasonable rate limits to keep
          the Service stable.
        </P>
      </Section>

      <Section title="8. Data retention">
        <P>
          Run history and artifacts on the Service are kept until you delete the project or
          organization they belong to; there is no fixed retention window, and we don’t delete them
          on a schedule. See our{' '}
          <Link to={PRIVACY_ROUTE} className="text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{' '}
          for how we handle your data.
        </P>
      </Section>

      <Section title="9. Availability & changes">
        <P>
          We work to keep the Service available but don’t guarantee uninterrupted or error-free
          operation. We may add, change, or remove features, and we may suspend the Service for
          maintenance. We’ll aim to give notice of material changes where practical.
        </P>
      </Section>

      <Section title="10. Intellectual property">
        <P>
          The Service, including its design and trademarks (other than the MIT-licensed Nijam
          software and your own data), is owned by Nijam and its licensors. These Terms don’t grant
          you any rights in our intellectual property except the limited right to use the Service;
          your rights in the software come from its MIT license.
        </P>
      </Section>

      <Section title="11. Termination">
        <P>
          You may stop using the Service and delete your account at any time. We may suspend or
          terminate your access if you breach these Terms or use the Service in a way that risks
          harm to others or to the Service. On termination, your right to use the Service ends and
          your data may be deleted in accordance with our retention practices.
        </P>
      </Section>

      <Section title="12. Disclaimers">
        <P>
          The Service is provided “as is” and “as available”, without warranties of any kind,
          whether express or implied, including fitness for a particular purpose and
          non-infringement. Nijam is an analytics aid; you’re responsible for decisions you make
          based on it.
        </P>
      </Section>

      <Section title="13. Limitation of liability">
        <P>
          To the maximum extent permitted by law, Nijam and its suppliers will not be liable for any
          indirect, incidental, special, consequential, or punitive damages, or for lost profits or
          data. Our total liability arising out of or relating to the Service is limited to the
          amount you paid us in the 12 months before the event giving rise to the claim.
        </P>
      </Section>

      <Section title="14. Indemnification">
        <P>
          You agree to indemnify and hold Nijam harmless from claims and expenses arising out of
          your data, your use of the Service, or your breach of these Terms.
        </P>
      </Section>

      <Section title="15. Governing law">
        <P>
          These Terms are governed by the laws of the jurisdiction in which Nijam is established,
          without regard to its conflict-of-law rules, and you agree to the exclusive jurisdiction
          of its courts for any dispute not subject to arbitration or a small-claims forum.
        </P>
      </Section>

      <Section title="16. Changes to these Terms">
        <P>
          We may update these Terms from time to time. When we do, we’ll revise the “Last updated”
          date above and, for material changes, take reasonable steps to notify you. Continuing to
          use the Service after changes take effect means you accept the updated Terms.
        </P>
      </Section>

      <Section title="17. Contact">
        <P>
          Questions about these Terms? Email us at{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
          .
        </P>
      </Section>
    </LegalLayout>
  );
}
