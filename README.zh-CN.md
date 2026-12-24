<p align="center"><a href="https://kkb.ai"><img src="./public/kkb.png" width="96" height="96" alt="KKB.ai"></a></p>
<h1 align="center">KKB.ai Web</h1>
<p align="center"><a href="https://kkb.ai">kkb.ai</a> · <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a></p>

这是 [KKB.ai](https://kkb.ai) 的开源前端。下载后即可浏览十种语言的 AI 和非 AI 产品目录，无需账号、数据库或密钥。

[![KKB.ai 导航站](./public/share.png)](https://kkb.ai/zh)

## 本地运行

准备 Node.js 22 或更新版本以及 npm，在仓库根目录执行

```sh
npm ci
npm run dev
```

打开 [中文首页](http://localhost:3000/zh)，可以先读[操作指南](http://localhost:3000/zh/guides)，再并排[比较 Whisper 和 Descript](http://localhost:3000/zh/compare?tools=whisper,descript)。

## 可以体验什么

- 在[大模型导航](https://kkb.ai/zh/models)按用途筛选图像、视频与声音模型。可分别查看官网、源码和权重，使用前请核对许可。
- 按名称、标签或任务搜索，按类别与定价筛选，最多同时比较三款工具。
- 切换英文、简繁中文、韩文、日文、法文、德文、俄文、西班牙文和巴西葡萄牙文。浏览器在本机保存主题与对比列表。
- 从教程进入相关工具和同类产品。目录内容随源码发布，排名同分时沿用目录顺序。
- 检查规范网址、多语言替代链接、社交分享卡片与 JSON-LD。公开数据入口包括 `/robots.txt`、`/sitemap.xml`、`/tools.json`、`/feed.xml`、`/llms.txt` 和 `/llms-full.txt`。订阅与纯文本入口支持全部十个语言代码，例如 `?lang=zh-tw` 或 `?lang=pt`。

工作台源码涵盖登录注册、作品投稿、审核与数据面板。独立版本展示访客预览，账号操作默认关闭。仓库不包含线上用户、数据库、邮件、审核、翻译服务和统计 SDK。[线上目录](https://kkb.ai) 独立维护。

## 内容和部署

在 `/zh/all` 浏览全部工具，按平台、离线能力和免费额度筛选，或到 `/zh/weekly` 查看周榜预览。场景选型见 `/zh/collections`，最新收录见 `/zh/new`。工具条目在 `lib/catalog.ts`，教程在 `lib/guides.ts`，界面标签在 `lib/ui.ts`。教程里的工具标识须与目录条目一致。接入工作台 API 后，公开目录仍读取随代码发布的数据。需要实时目录时，可在 `lib/server/public.ts` 接入自己的公开数据源。

```sh
npm run typecheck
npm run build
npm start
```

Vercel 请选择 Next.js 预设，其他 Node.js 主机可用 `npm start` 运行。公开目录采用静态数据，动态路由和可选接口转发仍依赖 Next.js 运行环境。仅提供 HTML 文件的主机无法运行全部功能。

[`.env.example`](.env.example) 中的变量都可留空。本地开发写入 `.env.local`，线上部署在构建前设置。

| 变量 | 用途 |
| --- | --- |
| `KKB_SITE_ORIGIN` | 自己站点的 HTTPS 源地址。留空时演示版返回 `X-Robots-Tag: noindex`，规范网址指向 https://kkb.ai。 |
| `KKB_API_ORIGIN` | 自己控制的后端源地址，不带路径和 `/api`。本地开发支持回环地址的 HTTP 服务。 |
| `GOOGLE_VERIFICATION`、`BAIDU_VERIFICATION` | 用于验证自有域名的公开 meta 值。 |

变更地址后需要重新构建。正式运营前，请接入可信后端、替换示例条款与品牌素材，并核实域名归属。请求格式、会话和返回类型见[接口约定](API.md)。

## 参考和许可

本项目参考了 [Toolso AI](https://github.com/coolchange-ai/toolso-ai-open) 的产品设计。该项目版权归 CoolChange.AI 所有，使用 [Apache 2.0 许可](https://github.com/coolchange-ai/toolso-ai-open/blob/main/LICENSE)。KKB.ai Web 使用独立的界面、编辑内容和只读演示接口。

源码采用 [Apache 2.0 许可](LICENSE)。KKB.ai 品牌、第三方产品名称、图标和商标归各自权利人所有，代码许可不授予品牌使用权。详见 [NOTICE](NOTICE) 和[图标来源](BRANDS.md)。
