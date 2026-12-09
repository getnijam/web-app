import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { IS_NIJAM_CLOUD, SELF_HOSTING_DOCS_URL } from '@/lib/cloud';

const NUMBER_WORDS: Record<number, string> = { 1: 'one', 2: 'two', 3: 'three' };

/**
 * Explains why "New organization" is turned off: this account has created as many
 * organizations as the instance allows (`MAX_ORGS_PER_USER`). Joining by invitation
 * is never limited. On nijam.dev it also points at running your own instance.
 */
export function OrgLimitNotice({ limit }: { limit: number | null }) {
  // The API answered "cannot create" but the limit itself did not load: stay general.
  const count = limit ?? 1;
  const word = NUMBER_WORDS[count] ?? String(count);
  const noun = count === 1 ? 'organization' : 'organizations';

  return (
    <Flex
      direction="col"
      gap={1}
      className="rounded-lg border border-border bg-muted/40 px-4 py-3"
      data-testid="org-limit-notice"
    >
      <Text as="span" className="text-sm font-medium">
        You have created your {word} {noun}
      </Text>
      <Text as="span" className="text-sm text-pretty text-muted-foreground">
        This instance allows {word} {noun} per account. You can still join any number of
        organizations by invitation.
        {IS_NIJAM_CLOUD && ' On your own instance there is no limit.'}
      </Text>
      {IS_NIJAM_CLOUD && (
        <a
          href={SELF_HOSTING_DOCS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-sm font-medium text-foreground underline-offset-4 hover:underline"
        >
          Self-hosting guide
        </a>
      )}
    </Flex>
  );
}
