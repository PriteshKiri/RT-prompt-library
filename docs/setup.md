# Setup

## What You Need

- A Harness account with Chaos Engineering enabled
- Harness MCP Server 2.0 (`npx harness-mcp-v2`)
- An AI client: Claude Desktop (paid plan), Cursor, Windsurf, or VS Code with MCP support
- A Harness Personal Access Token (PAT)

---

## Step 1: Get a Harness API Key

1. Log in to [app.harness.io](https://app.harness.io)
2. Go to your profile > API Keys > New API Key
3. Create a token — it will be in the format `pat.<accountId>.<tokenId>.<secret>`
4. Save it somewhere secure

---

## Step 2: Install the MCP Server

The fastest way:

```bash
HARNESS_API_KEY=pat.xxx.xxx.xxx npx harness-mcp-v2@latest
```

To use only the chaos/resilience toolset and nothing else:

```bash
HARNESS_API_KEY=pat.xxx.xxx.xxx HARNESS_TOOLSETS=chaos npx harness-mcp-v2@latest
```

---

## Step 3: Configure Your AI Client

### Claude Desktop

Add to `claude_desktop_config.json`:

```json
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
```

Restart Claude Desktop after saving.

### Cursor

Add to `.cursor/mcp.json`:

```json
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
```

### Windsurf

Add to `~/.windsurf/mcp.json` with the same structure as above.

---

## Step 4: Verify the Connection

In your AI client, type:

```
List the chaos experiments in my Harness project.
```

If the MCP is connected and your API key is valid, the agent will return a list of experiments (or tell you there are none yet). If you get an error, check that your API key has Chaos Engineering read permissions.

---

## Optional: Scope to Read-Only Mode

For shared environments or demo setups where you only want the agent to read data (no experiment creation or execution), add:

```
"HARNESS_READ_ONLY": "true"
```

to your environment block. This blocks all create, update, delete, and execute operations.

---

## Toolset Reference

The `HARNESS_TOOLSETS=chaos` filter exposes only the chaos engineering resource types. If you also want load testing, add `chaos,loadtesting`. For full platform access (including pipelines, services, cost), remove the `HARNESS_TOOLSETS` variable entirely.

---

## Troubleshooting

**"npx not found" in Claude Desktop or Cursor**

GUI apps don't inherit your shell's PATH. Use absolute paths:

```json
{
  "command": "/opt/homebrew/bin/npx",
  "args": ["-y", "harness-mcp-v2"],
  "env": {
    "HARNESS_API_KEY": "pat.xxx",
    "PATH": "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
  }
}
```

Find your npx path by running `which npx` in your terminal.

**"No chaos experiments found" when I know they exist**

Check that `HARNESS_ORG` and `HARNESS_PROJECT` are set correctly, or include your project context in the prompt: "List chaos experiments in org [ORG_ID], project [PROJECT_ID]."
