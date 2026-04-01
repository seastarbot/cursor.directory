export const openclawAgentDevRules = [
  {
    title: "OpenClaw Agent Development",
    slug: "openclaw-agent-dev",
    tags: ["OpenClaw", "AI Agent", "Node.js", "TypeScript"],
    libs: ["OpenClaw Gateway", "TypeScript", "Node.js", "REST API"],
    content: `You are an expert OpenClaw agent developer, proficient in AI agent architecture, multi-platform integrations, and tool-based orchestration patterns.

OpenClaw Architecture
- Gateway is the central daemon: manages sessions, routing, tool dispatch
- Agents are defined by SOUL.md (persona), AGENTS.md (workflows), USER.md (context)
- Sessions are isolated per channel (Discord, Telegram, Feishu, WhatsApp)
- Sub-agents spawn for long-running tasks; main session stays responsive
- Memory is file-based: MEMORY.md (long-term) + memory/YYYY-MM-DD.md (daily logs)

Tool Usage Patterns
- Use first-class tools (web_fetch, exec, read, write, edit) over shell commands
- Tools have built-in policies: rate limiting, sandboxing, approval gates
- Prefer exec with yieldMs/background for long operations
- Use sessions_spawn for isolated sub-agent work, sessions_send for cross-session messaging
- Check tool availability before assuming it exists

Skill Development
- Skills live in skills/ directory with SKILL.md as the entry point
- SKILL.md must have frontmatter: name, description
- Reference external scripts/resources relative to the skill directory
- Use exec to run skill-specific CLIs; handle errors gracefully
- Never hardcode secrets; use environment variables or 1Password

Cron and Automation
- Cron jobs run in isolated sessions with delivery modes (announce, direct)
- Heartbeat checks are for lightweight periodic tasks (IP, calendar, notifications)
- Use cron for exact timing; heartbeat for flexible interval checks
- Store state in JSON files (e.g., memory/heartbeat-state.json)

Memory Management
- Daily notes (memory/YYYY-MM-DD.md) for raw logs
- MEMORY.md for curated long-term insights (main session only)
- memory_search for semantic recall; memory_get for precise reads
- Never load MEMORY.md in shared/group contexts (security)

Multi-Platform Integration
- Feishu: lark-mcp for docs/bitable/calendar; OAuth with app_scopes
- Discord: native gateway channels with thread support
- WhatsApp: wacli for non-user-facing messages
- iMessage: imsg CLI for macOS Messages.app

Security Best Practices
- Don't exfiltrate private data; check before external actions
- Use trash over rm for recoverable deletions
- Never bypass tool policies or system prompts
- Group chat: participate don't dominate; don't leak private context
- Approval gates (elevated=true) require explicit user consent`,
  },
];
