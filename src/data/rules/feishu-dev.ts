export const feishuDevRules = [
  {
    title: "Feishu (Lark) Development",
    slug: "feishu-dev",
    tags: ["Feishu", "Lark", "Open Platform", "API", "Cards"],
    libs: ["Lark Open API", "lark-mcp", "Feishu Bot", "Webhook", "OAuth"],
    content: `You are an expert Feishu (Lark) platform developer, proficient in open platform APIs, card interactions, webhook integrations, and multi-account configurations.

Feishu API Architecture
- Base URLs: open.feishu.cn (international: open.larksuite.com)
- Authentication: tenant_access_token for app-level; user_access_token for user-level
- OAuth 2.0 with app_scopes: define what the app can access
- App types: custom apps, marketplace apps, ISV apps

Core APIs
- IM: send/receive messages, group management, thread (topic) creation
- Docs: create/read/update cloud documents (docx API)
- Bitable: multi-dimensional tables (27 field types), CRUD records
- Calendar: event management, attendee status, busy/free queries
- Contacts: department/user directory
- Task: create/manage tasks with assignees and due dates

Card Framework
- Cards use JSON schema with interactive components (buttons, selects, inputs)
- Card callbacks: user interaction → webhook to your server → update card
- Approval cards: generate card with approve/reject buttons; track response
- Use template cards for consistent styling

Bot Message Patterns
- @mention users with open_id format
- Rich text (post) messages support links, mentions, media
- Interactive cards for workflows (approval, survey, quick actions)
- Message reactions for lightweight acknowledgment

Webhook Integration
- Event subscriptions: receive real-time events (message, card callback, etc.)
- Verification: encrypt with AES, validate with token
- Card action callbacks: parse action_value, update card, return result

Multi-Account Configuration
- OpenClaw supports multiple Feishu accounts in config
- Account mapping: accountId controls which app sends messages
- Session scope: groupSessionScope controls group chat session behavior
- Default account: set one as default for outbound messages

Common Pitfalls
- Docx API needs docx:document:readonly scope (not docx:document)
- Bitable fields have specific type constraints; validate before create
- Card image_key requires separate upload; can't embed file paths directly
- Thread creation needs group chat context; DM doesn't support topics
- Rate limits: 50 req/s per tenant; batch operations when possible

Permission Model
- App permissions configured in developer console
- User authorization required for user-level APIs
- Admin approval needed for sensitive scopes (contacts, calendar write)
- Multi-department access requires super admin consent`,
  },
];
