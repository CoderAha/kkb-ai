<p align="center"><a href="https://kkb.ai"><img src="./public/kkb.png" width="96" height="96" alt="KKB.ai"></a></p>
<h1 align="center">KKB.ai Web</h1>
<p align="center"><a href="https://kkb.ai">kkb.ai</a> · <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a></p>

The open-source frontend of [KKB.ai](https://kkb.ai), a multilingual directory of AI and non-AI products. Run a working catalog locally with no accounts, database or API keys.

[![KKB.ai directory preview](./public/share.png)](https://kkb.ai)

## Try it

Use Node.js 22 or later and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000/en](http://localhost:3000/en). Try [the Chinese guides](http://localhost:3000/zh/guides), [a Japanese profile](http://localhost:3000/ja/tools/whisper) or [a side-by-side comparison](http://localhost:3000/en/compare?tools=whisper,descript).

## What runs locally

- Explore [AI models](https://kkb.ai/en/models) for images, video and audio. Filter by task, code availability or downloadable weights. Check each model’s terms before use.
- Explore task collections under `/en/collections` and dated listings under `/en/new`. Search by name, tag or task. Filter by category and pricing. Compare up to three tools.
- Switch between English, Simplified and Traditional Chinese, Korean, Japanese, French, German, Russian, Spanish and Brazilian Portuguese. Your theme and comparison list stay in your browser.
- Browse all tools at `/en/all`, use platform and offline filters or compare access limits. `/en/weekly` previews the weekly lists.
- Follow a guide, inspect related tools and open the publisher’s website. The catalog and tutorials are an editorial snapshot. Ranking ties retain catalog order.
- Inspect canonical links, language alternates, Open Graph metadata and JSON-LD. Public discovery routes include `/robots.txt`, `/sitemap.xml`, `/tools.json`, `/feed.xml`, `/llms.txt` and `/llms-full.txt`. Pass `?lang=zh` or `?lang=ja` to the feed and text endpoints.

Studio includes the account, submission, moderation and dashboard screens. The standalone build shows a guest preview and disables account operations. It includes no production users, storage, email delivery, moderation service, translation provider or analytics SDK. The [live directory](https://kkb.ai) operates separately.

## Content and deployment

Edit `lib/catalog.ts` for tools, `lib/guides.ts` for workflows and `lib/ui.ts` for interface labels. Match each guide’s tool references to a catalog slug. Replace `lib/server/public.ts` if you want an external public feed. It always serves the bundled catalog, even with a Studio API connected.

```sh
npm run typecheck
npm run build
npm start
```

Use the Next.js preset on Vercel or a Node.js host that runs `npm start`. The content is static, but route handlers and optional API rewrites use the Next.js runtime. A plain HTML-only host cannot serve all routes.

All settings in [`.env.example`](.env.example) are optional. Set them in `.env.local` for development or in your hosting dashboard before building.

| Variable | Effect |
| --- | --- |
| `KKB_SITE_ORIGIN` | Your public HTTPS origin. Without it the demo sends `X-Robots-Tag: noindex` and canonical URLs point to https://kkb.ai. |
| `KKB_API_ORIGIN` | The origin of an API you operate. Omit the path and trailing `/api`. Loopback HTTP is supported for local development. |
| `GOOGLE_VERIFICATION`, `BAIDU_VERIFICATION` | Optional public site verification meta values for your domain. |

Rebuild after changing an origin. Use a separate trusted backend, replace the demo policies and artwork, then verify ownership of your own domain before enabling indexing. See [the API contract](API.md) for requests, session requirements and response types.

## Credits and license

[Toolso AI](https://github.com/coolchange-ai/toolso-ai-open), © 2025 CoolChange.AI, served as a product reference under [Apache 2.0](https://github.com/coolchange-ai/toolso-ai-open/blob/main/LICENSE). KKB.ai Web has its own UI, editorial catalog and read-only demo adapter.

Code is licensed under [Apache 2.0](LICENSE). KKB.ai branding and third-party product names, icons and trademarks remain with their owners. The code license grants no branding rights. See [NOTICE](NOTICE) and [icon sources](BRANDS.md).
