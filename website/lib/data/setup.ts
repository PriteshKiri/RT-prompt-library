import type { SetupContent } from "../types";

export const setup: SetupContent = {
  prereqs: [
    "A Harness account with Chaos Engineering enabled",
    "Harness MCP Server 2.0 (`npx harness-mcp-v2`)",
    "An AI client: Claude Desktop (paid plan), Cursor, Windsurf, or VS Code with MCP support",
    "A Harness Personal Access Token (PAT)",
  ],
  steps: [
    {
      title: "Get a Harness API Key",
      body: `1. Log in to app.harness.io
2. Go to your profile → API Keys → New API Key
3. Create a token — it will be in the format \`pat.<accountId>.<tokenId>.<secret>\`
4. Save it somewhere secure`,
    },
    {
      title: "Install the MCP Server",
      body: `The fastest way:

\`\`\`bash
HARNESS_API_KEY=pat.xxx.xxx.xxx npx harness-mcp-v2@latest
\`\`\`

To use only the chaos/resilience toolset:

\`\`\`bash
HARNESS_API_KEY=pat.xxx.xxx.xxx HARNESS_TOOLSETS=chaos npx harness-mcp-v2@latest
\`\`\``,
    },
    {
      title: "Configure Your AI Client",
      body: `For Cursor, add to \`.cursor/mcp.json\`:

\`\`\`json
{
  "mcpServers": {
    "harness": {
      "command": "npx",
      "args": ["harness-mcp-v2"],
      "env": {
        "HARNESS_API_KEY": "pat.xxx.xxx.xxx",
        "HARNESS_TOOLSETS": "chaos"
      }
    }
  }
}
\`\`\`

For Claude Desktop, use the same JSON in \`claude_desktop_config.json\`. For Windsurf, in \`~/.windsurf/mcp.json\`.`,
    },
    {
      title: "Verify the Connection",
      body: `In your AI client, type:

\`\`\`
List the chaos experiments in my Harness project.
\`\`\`

If the MCP is connected and your API key is valid, the agent will return a list of experiments (or tell you there are none yet).`,
    },
  ],
};
