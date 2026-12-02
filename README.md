# 我的 AstroWind 博客配置

我的博客从 Firefly 换到了 AstroWind。首页直接放文章，原来的文章地址继续用，动态、留言和番组页也留了下来。这里把用到的配置和页面改动公开，方便想做类似调整的人对照。[线上博客](https://azusaaa.com/)

## 本地看看

使用 Node.js 22.22.3 或更新的受支持版本。克隆仓库后，在 `BlogTheme` 目录运行下面三条命令。

```sh
cd BlogTheme
npm ci
npm run dev
```

示例里只有一篇 Markdown。点进文章能看到目录、小节链接、公式和备注。改完可以运行 `npm run build` 和 `npm run preview` 检查静态站点，全文搜索索引在构建时生成。

## 配置放在哪里

| 想看什么 | 文件 |
| --- | --- |
| 首页、文章地址、每页篇数、封面选图时机 | [本站配置](BlogAstro/wind/config.yaml) |
| 导航里的分组，以及如何按栏目开关隐藏菜单项 | [菜单定义](BlogAstro/src/config/navBarConfig.ts) · [接入 AstroWind 导航栏](BlogAstro/wind/navigation.ts) |
| 文章里的备注、代码折叠和小节链接 | [Markdown 渲染](BlogTheme/astro.config.ts) · [代码配置](BlogAstro/src/config/expressiveCodeConfig.ts) · [文章组件](BlogTheme/src/components/blog/PostBody.astro) |
| 没写封面时用哪个图床 | [封面来源](BlogAstro/src/config/coverImageConfig.ts) · [构建时解析封面](BlogTheme/src/utils/blog.ts) |
| Twikoo、Giscus 和 Umami | [评论配置示例](BlogAstro/src/config/commentConfig.ts) · [统计配置示例](BlogAstro/src/config/analyticsConfig.ts) |
| 动态、番组、友链等栏目怎么接回来 | [栏目入口](BlogAstro/wind/pages/) · [注册路由](BlogAstro/wind/astro.config.ts) · [栏目开关](BlogAstro/src/config/siteConfig.ts) |

`BlogTheme/site/` 是上面那个示例实际读取的配置。它使用示例域名和站名，评论、统计和随机图床默认关闭。改文章排版或搭一个自己的文章列表，可以从这里开始。

`BlogAstro/wind/` 是线上博客用的配置入口，`BlogAstro/src/` 收录了它用到的部分 Firefly 配置和组件。照着移植个人栏目时，还需要接上自己的内容集合、图片、翻译和服务。公开的参考配置里，站点标志用了通用图标，评论实例、统计标识和番组账号由使用者填写。

## 来源和许可

博客布局与基础组件修改自 AstroWind。导航配置、部分栏目组件、Markdown 指令和全文订阅复用了 Firefly 的代码。代码沿用 MIT 许可，Inter 字体采用 SIL Open Font License 1.1。[AstroWind 源码基线](https://github.com/arthelokyo/astrowind/tree/14e1a691f80548dcc36370847b1a02c0d0b12821) · [Firefly](https://github.com/CuteLeaf/Firefly) · [代码许可](LICENSE.md) · [第三方声明](BlogTheme/licenses/)
