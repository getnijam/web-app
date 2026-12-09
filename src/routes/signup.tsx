import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { LOGIN_ROUTE, PRIVACY_ROUTE, TERMS_ROUTE } from '@/lib/routes';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { MailCheck } from 'lucide-react';
import { z } from 'zod';
import { signup } from '@/client';
import type { InstanceResponse, InvitePreviewResponse } from '@/client';
import { previewInvitationOptions } from '@/client/@tanstack/react-query.gen';
import { AuthLayout, AuthHeading, FieldError } from '@/components/auth/AuthLayout';
import { SignInOptions, SsoButton } from '@/components/auth/OAuthButtons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { ErrorBanner } from '@/components/states/ErrorState';
import { LoadingState } from '@/components/states/LoadingState';
import { isApiError } from '@/lib/api-error';
import { tooLongMessage } from '@/lib/form-messages';
import { redirectAuthedToDashboard } from '@/lib/auth-redirect';
import { IS_NIJAM_CLOUD } from '@/lib/cloud';
import { useInstance } from '@/lib/instance';
import { INVITE_ONLY_MESSAGE } from '@/lib/oauth-error';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/signup')({
  // Client-rendered auth/utility form: beforeLoad (redirect-if-authed) runs in the
  // browser with the session cookie, and these are forms with no SEO value.
  ssr: false,
  head: () =>
    seo({
      title: 'Create your account',
      description:
        'Sign up for Nijam and start tracking your Playwright, pytest, and Vitest runs, flakiness, and failures.',
      path: '/signup',
      noindex: true,
    }),
  beforeLoad: ({ context }) => redirectAuthedToDashboard(context.queryClient),
  component: SignupPage,
  // `invite` is an invitation token (from the invitation page). It fixes the email to
  // the invited address and is what lets someone register on an instance that has
  // sign-up turned off.
  validateSearch: (search: Record<string, unknown>): { email?: string; invite?: string } => ({
    email: typeof search.email === 'string' ? search.email : undefined,
    invite: typeof search.invite === 'string' ? search.invite : undefined,
  }),
});

const SignupSchema = z.object({
  name: z
    .string()
    .min(1, 'Enter your name.')
    .max(80, tooLongMessage(80))
    .optional()
    .or(z.literal('')),
  email: z.string().email('Enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(128, tooLongMessage(128)),
});
type SignupForm = z.infer<typeof SignupSchema>;

const SIGN_IN_LINK = 'font-medium text-foreground underline-offset-4 hover:underline';

function SignupPage() {
  const { email: prefillEmail, invite } = Route.useSearch();
  const { instance, isLoading } = useInstance();
  const preview = useQuery({
    ...previewInvitationOptions({ path: { token: invite ?? '' } }),
    enabled: Boolean(invite),
    retry: false,
  });

  if (isLoading || (invite && preview.isLoading)) {
    return (
      <AuthLayout>
        <LoadingState message={null} />
      </AuthLayout>
    );
  }

  // Single sign-on is the only way in, and it creates the account on first sign-in.
  if (instance.sso.enforced) {
    return (
      <AuthLayout>
        <Flex direction="col" gap={6}>
          <AuthHeading
            title="Create your account"
            description="This instance signs in through your company identity provider. Your account is created the first time you sign in."
          />
          <SsoButton providerName={instance.sso.providerName} primary />
        </Flex>
      </AuthLayout>
    );
  }

  const invitation = invite && preview.data?.status === 'pending' ? preview.data : null;

  // A token that is unknown, expired or already used.
  if (invite && !invitation) {
    return (
      <Notice
        title="Invitation not found"
        description="This invitation link is invalid, has expired, or was already used. Ask an organization member to send a new one."
      />
    );
  }

  // Sign-up is turned off and there is no invitation in hand.
  if (!instance.signupOpen && !invitation) {
    return <Notice title="Create your account" description={INVITE_ONLY_MESSAGE} />;
  }

  return (
    <SignupFormView
      instance={instance}
      invitation={invitation}
      inviteToken={invitation ? invite : undefined}
      prefillEmail={prefillEmail}
    />
  );
}

/** A page with no form: says why, and points at sign-in. */
function Notice({ title, description }: { title: string; description: string }) {
  return (
    <AuthLayout>
      <Flex direction="col" gap={6}>
        <AuthHeading title={title} description={description} />
        <Button asChild size="lg" variant="outline" className="w-full">
          <Link to={LOGIN_ROUTE}>Sign in</Link>
        </Button>
      </Flex>
    </AuthLayout>
  );
}

function SignupFormView({
  instance,
  invitation,
  inviteToken,
  prefillEmail,
}: {
  instance: InstanceResponse;
  invitation: InvitePreviewResponse | null;
  inviteToken?: string;
  prefillEmail?: string;
}) {
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const form = useForm<SignupForm>({
    resolver: zodResolver(SignupSchema),
    defaultValues: { email: invitation?.email ?? prefillEmail ?? '' },
  });

  const mutation = useMutation({
    mutationFn: (body: SignupForm) =>
      signup({
        body: {
          email: body.email,
          password: body.password,
          name: body.name || undefined,
          inviteToken,
        },
        throwOnError: true,
      }),
    onSuccess: (_data, variables) => setSubmittedEmail(variables.email),
    onError: (err: unknown) => {
      if (isApiError(err) && err.error.field) {
        form.setError(err.error.field as keyof SignupForm, { message: err.error.message });
      } else if (isApiError(err)) {
        setFormError(err.error.message);
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    },
  });

  if (submittedEmail) {
    return (
      <AuthLayout>
        <Flex direction="col" gap={6}>
          <Flex
            align="center"
            justify="center"
            className="h-11 w-11 rounded-full bg-primary/10 text-primary"
          >
            <MailCheck className="h-5 w-5" />
          </Flex>
          <AuthHeading
            title="Check your inbox"
            description={
              <>
                We sent a verification link to{' '}
                <Text as="span" weight="medium" color="default">
                  {submittedEmail}
                </Text>
                . Click it to finish setting up your account.
              </>
            }
          />
          <Text color="muted">
            Didn’t get it? Check spam, or{' '}
            <Link to={LOGIN_ROUTE} search={{ invite: inviteToken }} className={SIGN_IN_LINK}>
              sign in
            </Link>{' '}
            to resend.
          </Text>
        </Flex>
      </AuthLayout>
    );
  }

  // Social and single sign-on carry the invitation along, so the person lands on the
  // page that accepts it.
  const next = inviteToken ? `/invite?token=${inviteToken}` : '/orgs';

  return (
    <AuthLayout>
      <Flex direction="col" gap={6}>
        <AuthHeading
          title="Create your account"
          description={
            invitation
              ? `You have been invited to join ${invitation.orgName}.`
              : 'Start tracking your Playwright, pytest & Vitest runs in minutes.'
          }
        />

        <SignInOptions instance={instance} next={next} />

        <Flex
          as="form"
          direction="col"
          gap={4}
          onSubmit={form.handleSubmit((data) => {
            setFormError(null);
            mutation.mutate(data);
          })}
        >
          {formError && <ErrorBanner>{formError}</ErrorBanner>}

          <Flex direction="col" gap={1.5}>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              data-testid="signup-name"
              autoComplete="name"
              {...form.register('name')}
            />
            <FieldError message={form.formState.errors.name?.message} />
          </Flex>

          <Flex direction="col" gap={1.5}>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              data-testid="signup-email"
              type="email"
              autoComplete="email"
              readOnly={Boolean(invitation)}
              {...form.register('email')}
            />
            {invitation && (
              <Text variant="caption" color="muted">
                The invitation was sent to this address.
              </Text>
            )}
            <FieldError message={form.formState.errors.email?.message} />
          </Flex>

          <Flex direction="col" gap={1.5}>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              data-testid="signup-password"
              type="password"
              autoComplete="new-password"
              {...form.register('password')}
            />
            {!form.formState.errors.password && (
              <Text variant="caption" color="muted">
                At least 8 characters.
              </Text>
            )}
            <FieldError message={form.formState.errors.password?.message} />
          </Flex>

          <Button
            type="submit"
            size="lg"
            data-testid="signup-submit"
            className="w-full"
            loading={mutation.isPending}
          >
            {mutation.isPending ? 'Creating account…' : 'Create account'}
          </Button>

          {/* The terms and privacy pages exist on nijam.dev only. */}
          {IS_NIJAM_CLOUD && (
            <Text color="muted" align="center" className="text-xs">
              By creating an account, you agree to our{' '}
              <Link to={TERMS_ROUTE} className="text-foreground underline-offset-4 hover:underline">
                Terms
              </Link>{' '}
              and{' '}
              <Link
                to={PRIVACY_ROUTE}
                className="text-foreground underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </Text>
          )}
        </Flex>

        <Text color="muted" align="center">
          Already have an account?{' '}
          <Link to={LOGIN_ROUTE} search={{ invite: inviteToken }} className={SIGN_IN_LINK}>
            {invitation ? 'Sign in to accept' : 'Sign in'}
          </Link>
        </Text>
      </Flex>
    </AuthLayout>
  );
}
