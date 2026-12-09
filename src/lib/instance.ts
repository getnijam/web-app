import { useQuery } from '@tanstack/react-query';
import type { InstanceResponse } from '@/client';
import { getInstanceOptions } from '@/client/@tanstack/react-query.gen';

/**
 * What to assume when `GET /v1/instance` cannot be read: the plain password form, no
 * extra buttons, no limits. Nothing here grants anything, the API enforces every rule
 * itself; this only decides which controls to draw.
 */
const FALLBACK_INSTANCE: InstanceResponse = {
  limits: { testsPerMonth: null, orgsPerUser: null },
  sso: { enabled: false, enforced: false, providerName: null },
  oauth: { google: false, github: false },
  signupOpen: true,
};

/**
 * This instance's public settings (limits, single sign-on, social sign-in, whether
 * sign-up is open). They only change when the operator restarts the API, so the result
 * is cached for the visit.
 */
export function useInstance(): { instance: InstanceResponse; isLoading: boolean } {
  const query = useQuery({ ...getInstanceOptions(), staleTime: 5 * 60 * 1000, retry: 1 });
  return { instance: query.data ?? FALLBACK_INSTANCE, isLoading: query.isLoading };
}
