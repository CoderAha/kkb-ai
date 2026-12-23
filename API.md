# Studio API · 工作台接口

All requests use same-origin `/api/{action}` URLs and JSON. With no upstream, `GET /api/me` returns `{"user":null,"favorites":[],"mailConfigured":false}`. Other application actions return HTTP 503 with `{"code":"SERVICE_UNAVAILABLE","error":"This frontend has no connected API."}`. No body is stored.

所有请求均使用本站 `/api/{action}` 和 JSON。默认只提供访客身份，其余操作返回 503。设置 `KKB_API_ORIGIN` 并重建后，Next.js 仅转发下表所列路径。示例地址为 `http://127.0.0.1:4000`，请替换为自己控制的服务。

## Interface · 请求与响应

Use the [shared tool and user types](lib/types.ts) and [Studio data shapes](components/StudioCommon.tsx). A question mark indicates an optional input. POST requests send `Content-Type: application/json`.

| Request | Input | Success data |
| --- | --- | --- |
| GET `me` | — | `{ user: User ∣ null, favorites: string[], mailConfigured: boolean }` |
| GET `dashboard`, `admin` | Session · 登录会话 | `Data` for the authorized scope. Only `admin` may include `activity` with the last 100 moderation events (id, actor ID, action, entity ID or slug, createdAt). |
| POST `register`, `login` | `email, password, lang` | `{ user, needsVerification? }` |
| POST `resend`, `forgot` | `email, lang` | `{ ok: true }` |
| POST `verify` | `token` | `{ ok: true }` |
| POST `reset` | `token, password` | `{ ok: true }` |
| POST `password` | `currentPassword, password` | `{ ok: true }` |
| POST `logout` | `{}` | `{ ok: true }` |
| POST `favorite` | `slug` | `{ favorites: string[] }` after toggling |
| POST `event` | `slug, type` where type is `view` or `click` | `{ ok: true }` |
| POST `submit` | `name, url, logo?, category, pricing, tags, lang, tagline, description, slug?, revision?` | Successful JSON |
| POST `review` | `slug, revision, action, reason?` | Successful JSON |
| POST `moderate` | `userId, blocked` | Successful JSON |

- `lang` accepts `en`, `zh` or `ja`. Use `slug` and `revision` when editing. Review actions are `approve`, `retry`, `reject`, `feature`, `unfeature`, `hide` and `delete`. Rejection requires a reason.
- Use non-2xx JSON errors with a stable `code`, such as `UNAUTHORIZED`, `FORBIDDEN` or `INVALID_INPUT`. See [localized messages](components/StudioText.ts).
- Use host-only HttpOnly session cookies over HTTPS with appropriate SameSite settings. Accept your frontend origin explicitly. Enforce session and role checks, CSRF protection, throttling and revision checks on the server. Mark private responses `Cache-Control: private, no-store`. No API credentials belong in the frontend.
- 账户与管理员权限必须由后端校验。请为前端域名设置安全的会话 Cookie，明确允许的来源，并实现跨站请求防护、限流、提交版本检查与私有响应禁用缓存。接口源地址不要包含任何密钥。
- Connecting this API affects Studio and interaction events. Browsing uses the local catalog. To display new approvals, replace the [public data adapter](lib/server/public.ts) with a sanitized, public-only data source.
