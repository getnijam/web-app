import { CopyButton } from '@/components/ui/copy-button';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/**
 * A dark code block with a labelled header and a copy button, used for the deploy
 * snippets on the landing and self-host pages. `code` is what the button copies.
 * `comment` is rendered after it in a muted tone and is left out of the copy, so
 * annotation lines never end up pasted into a shell.
 */
export function CodePanel({
  label,
  code,
  comment,
  className,
}: {
  label: string;
  code: string;
  comment?: string;
  className?: string;
}) {
  return (
    <div
      className={cn('min-w-0 overflow-hidden rounded-2xl bg-foreground text-background', className)}
    >
      <Flex align="center" gap={2} className="border-b border-background/10 py-1.5 pr-2 pl-4">
        <Text as="span" className="truncate text-xs text-background/60">
          {label}
        </Text>
        <CopyButton
          value={code}
          variant="ghost"
          size="icon"
          iconSize={14}
          className="ml-auto size-7 shrink-0 text-background/60 hover:bg-background/10 hover:text-background dark:hover:bg-background/10"
        />
      </Flex>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed">
        {code}
        {comment && <span className="text-background/60">{`\n\n${comment}`}</span>}
      </pre>
    </div>
  );
}
