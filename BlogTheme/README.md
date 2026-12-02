# AstroWind 博客改版

这份改版沿用了 AstroWind 的布局和视觉样式，把文章列表放在首页，为中文技术文章加上目录、小节链接、数学公式和长代码折叠。全文订阅和 Markdown 提示框复用了 Firefly 的实现。[AstroWind 上游](https://github.com/arthelokyo/astrowind) · [Firefly 上游](https://github.com/CuteLeaf/Firefly)

使用 Node 22.22.3 或更新的受支持版本，在此目录执行 `npm ci`，然后用 `npm run dev` 预览。`npm run build` 生成可部署到静态托管服务的 `dist/`，包括 Pagefind 全文索引。用 `npm run preview` 可以检查发布效果。

- 在 `site/config.yaml` 填入站名、正式域名、简介与部署路径。
- 在 `src/content/posts/` 写 Markdown 或 MDX。必填字段是 `title` 和 `published`。`description`、`category`、`tags` 和相对路径封面均可选。`draft: true` 的文章会从公开页面和订阅中过滤。
- 在 `site/navigation.ts` 调整菜单，在 `site/settings.ts` 调整文章许可。默认示例使用 CC BY-NC-SA 4.0。主题代码采用 MIT，详见 LICENSE.md 与 licenses/。
- `site/` 是站点定制入口。独立版默认关闭外部统计、评论与随机图床。独立版也会跳过设有密码的文章。可替换这里的组件和配置，以同一套文章页面接入自己的服务。
