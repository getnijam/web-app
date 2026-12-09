import { createFileRoute, redirect } from '@tanstack/react-router';
import { SELF_HOST_ROUTE } from '@/lib/routes';

// Nijam has no plans. This path stays only because other sites and search engines
// still link to it: it sends them, permanently, to the self-host page.
export const Route = createFileRoute('/_marketing/pricing')({
  beforeLoad: () => {
    throw redirect({ to: SELF_HOST_ROUTE, statusCode: 301 });
  },
});
