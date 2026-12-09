import { createFileRoute, redirect } from '@tanstack/react-router';
import { ORG_SETTINGS_ROUTE } from '@/lib/routes';

// This settings tab was removed. Old links and bookmarks land on General.
export const Route = createFileRoute('/_authed/orgs/$orgId/settings/domains')({
  beforeLoad: ({ params }) => {
    throw redirect({ to: ORG_SETTINGS_ROUTE, params: { orgId: params.orgId }, replace: true });
  },
});
