# AstroWind 博客改版

我把自己的博客从 Firefly 迁到了 AstroWind。这份改版保留了我写博客时常用的文章排版。首页直接放文章，正文有目录、公式、备注和代码折叠。你可以从这里搭一个自己的中文博客。[我的博客](https://azusaaa.com/) · [版本下载](https://github.com/dsyfb437/astrowind-blog-config/releases)

## 本地看看

在 GitHub 选择 **Use this template → Create a new repository** 可以建一份自己的博客。想先在本地看看，也可以下载并解压 beta。用 Node.js 22.22.3 或更新的受支持版本，在有 `package.json` 的目录运行下面两条命令。

```sh
npm ci
npm run dev
```

打开终端给出的地址。首页放了一篇示例，点进去就能看到正文效果。

## 换成自己的博客

在 `site/config.yaml` 改 `site.name` 和 `metadata.description`。`site.site` 填正式域名。如果要部署到 `https://用户名.github.io/仓库名/`，这里填 `https://用户名.github.io`，再把 `site.base` 设成 `/仓库名/`。菜单在 `site/navigation.ts`。

在 `src/content/posts/` 新建 `hello.md`，这篇文章就会出现在首页和 `/posts/hello/`。示例文章可以直接删掉。

```markdown
---
title: 我的第一篇文章
published: 2026-01-01
category: 随笔
tags: [博客]
---

## 开头

今天写点东西。
```

也可以写 MDX。封面和文章放在一起，frontmatter 里写 `image: ./cover.jpg`。`series` 和 `seriesOrder` 用来给系列文章分组、排序。标了 `draft: true` 或带有密码的文章会跳过发布。文章末尾的许可在 `site/settings.ts`，示例用 CC BY-NC-SA 4.0。长代码折叠的行数在 `site/code.ts`。

## 评论、统计和随机封面

这三项默认关闭，开哪项就填哪项。配置在 [site/services.ts](site/services.ts)，这里的值都会公开给访客。

| 想接什么 | 要填什么                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Twikoo   | 自己的 `envId`，例如已部署的评论服务地址。                                                                                                                   |
| Giscus   | 已启用 Discussions 并安装 Giscus 的仓库，在 [Giscus 配置页](https://giscus.app/zh-CN) 选好仓库和分类，把 `repo`、`repoId`、`category`、`categoryId` 填回来。 |
| Umami    | 自己的 `scriptUrl` 和 `websiteId`。记录的域名取自 `site.site`。                                                                                              |
| 随机封面 | 把自己的图床接口按优先顺序填进 `randomCoverProviders`，没有手动设封面的文章会用到它。                                                                        |

同时配置两个评论服务时，读者可以切换页签。单篇文章可以用 `comment: false` 关掉评论。封面默认在构建时请求图床，尽量把重定向后的图片地址直接写进页面。想让读者刷新时重新取图，把 `site/config.yaml` 中的 `randomCoverMode` 改成 `refresh`。

## 构建和发布

```sh
npm run check
npm run build
npm run preview
```

构建会生成 `dist/`，把里面的文件部署到 GitHub Pages 等静态托管即可。用预览地址可以试到完整的 Pagefind 搜索。读者可以订阅 `rss.xml` 或 `atom.xml`，两份订阅都包含文章正文。

我自己用的动态、番组、友链等栏目，连同迁移时的配置，留在 [site-reference 分支](https://github.com/dsyfb437/astrowind-blog-config/tree/site-reference/BlogAstro) 供对照。

## 来源和许可

布局和基础组件修改自 AstroWind，Markdown 指令、部分评论组件和全文订阅复用了 Firefly 的实现。代码沿用 MIT 许可，Inter 字体采用 SIL Open Font License 1.1。[AstroWind 源码基线](https://github.com/arthelokyo/astrowind/tree/14e1a691f80548dcc36370847b1a02c0d0b12821) · [Firefly](https://github.com/CuteLeaf/Firefly) · [代码许可](LICENSE.md) · [第三方声明](licenses/)
