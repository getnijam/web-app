import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CopyButton } from '@/components/ui/copy-button';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { customApiUrl } from '@/lib/api-base';

const KEY_PLACEHOLDER = 'nij_rk_...';

interface McpClient {
  id: string;
  label: string;
  command?: string;
  fileHint?: string;
  code?: string;
}

/**
 * Per-client setup. A `command` renders as a one-liner row; `code` as a block.
 * `apiUrl` is this instance's API address when the MCP server would not find it on its
 * own (see `customApiUrl`); it is passed along as `NIJAM_API_URL`.
 */
function mcpClients(apiUrl: string | null): McpClient[] {
  const jsonEnv = apiUrl
    ? `{ "NIJAM_API_KEY": "${KEY_PLACEHOLDER}", "NIJAM_API_URL": "${apiUrl}" }`
    : `{ "NIJAM_API_KEY": "${KEY_PLACEHOLDER}" }`;
  const tomlEnv = apiUrl
    ? `{ NIJAM_API_KEY = "${KEY_PLACEHOLDER}", NIJAM_API_URL = "${apiUrl}" }`
    : `{ NIJAM_API_KEY = "${KEY_PLACEHOLDER}" }`;
  const cliEnv = apiUrl
    ? `-e NIJAM_API_KEY=${KEY_PLACEHOLDER} -e NIJAM_API_URL=${apiUrl}`
    : `-e NIJAM_API_KEY=${KEY_PLACEHOLDER}`;

  // The standard `mcpServers` JSON block, Cursor and Claude Desktop both use it.
  const mcpServersJson = `{
  "mcpServers": {
    "nijam": {
      "command": "npx",
      "args": ["-y", "@nijam/mcp-server"],
      "env": ${jsonEnv}
    }
  }
}`;

  return [
    {
      id: 'claude-code',
      label: 'Claude Code',
      command: `claude mcp add -s user nijam ${cliEnv} -- npx -y @nijam/mcp-server`,
    },
    {
      id: 'cursor',
      label: 'Cursor',
      fileHint: 'Add to ~/.cursor/mcp.json (or .cursor/mcp.json in a project)',
      code: mcpServersJson,
    },
    {
      id: 'codex',
      label: 'Codex',
      fileHint: 'Add to ~/.codex/config.toml',
      code: `[mcp_servers.nijam]
command = "npx"
args = ["-y", "@nijam/mcp-server"]
env = ${tomlEnv}`,
    },
    {
      id: 'claude-desktop',
      label: 'Claude Desktop',
      fileHint: 'Add to claude_desktop_config.json',
      code: mcpServersJson,
    },
  ];
}

/**
 * Copy-paste setup for the Nijam MCP server, shown on the secret-keys page -
 * a read key created above is the credential the snippets need.
 */
export function McpSetupCard() {
  const clients = mcpClients(customApiUrl());
  return (
    <SettingsPanel title="Use with AI agents (MCP)">
      <Flex direction="col" gap={4} className="px-5 py-4">
        <Text color="muted" className="text-sm">
          The Nijam MCP server lets any MCP-capable agent, Claude Code, Cursor, Codex, Claude
          Desktop, and friends, answer questions about your test runs: what failed, why, since when,
          and what&rsquo;s flaky. It needs a read key (nij_rk_…) and can never change anything.
        </Text>

        <Tabs defaultValue={clients[0]!.id}>
          <TabsList>
            {clients.map((c) => (
              <TabsTrigger key={c.id} value={c.id}>
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {clients.map((c) => (
            <TabsContent key={c.id} value={c.id}>
              {c.command ? (
                <Flex align="center" gap={2} className="rounded-md bg-muted py-1.5 pr-1.5 pl-3">
                  <Text
                    as="code"
                    variant="code"
                    className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-foreground"
                  >
                    {c.command}
                  </Text>
                  <CopyButton
                    value={c.command}
                    variant="ghost"
                    size="icon-xs"
                    iconSize={13}
                    className="shrink-0"
                  />
                </Flex>
              ) : (
                <Flex direction="col" gap={2}>
                  <Flex align="center" justify="between" gap={2}>
                    <Text as="span" className="text-xs font-medium text-muted-foreground">
                      {c.fileHint}
                    </Text>
                    <CopyButton
                      value={c.code!}
                      variant="ghost"
                      size="xs"
                      iconSize={13}
                      label="Copy"
                    />
                  </Flex>
                  <Text
                    as="pre"
                    variant="code"
                    className="overflow-x-auto rounded-md bg-muted p-3 text-foreground"
                  >
                    {c.code}
                  </Text>
                </Flex>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <Text as="span" className="text-xs text-muted-foreground">
          Replace {KEY_PLACEHOLDER} with a read key from above, read keys cover the whole org, so
          agents can resolve any project by name.
        </Text>
      </Flex>
    </SettingsPanel>
  );
}
