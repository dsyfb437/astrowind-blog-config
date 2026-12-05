# Awai

一个基于 AstroWind 的中文博客主题。文章用 Markdown 或 MDX 写，生成的站点可以直接放到静态托管上。

[看演示](https://azusaaa.com/awai/) · [使用文档](docs/guide.md) · [下载](https://github.com/dsyfb437/awai/releases)

![Awai 的首页，横向封面旁是文章标题和摘要](docs/preview/desktop.webp)

## 开始使用

点仓库右上角的 **Use this template**，用自己的账号创建仓库，再克隆到本地。也可以先下载源码试用。需要 Node.js 22.22.3 或更高版本。

```sh
npm ci
npm run dev
```

打开终端给出的地址。把 `site/config.yaml` 里的站名和作者换成自己的，在 `src/content/posts/` 里写第一篇文章。

## 看看效果

- [Markdown 排版](https://azusaaa.com/awai/posts/markdown/)里有表格、插图和公式。[扩展写法](https://azusaaa.com/awai/posts/markdown-extensions/)演示了提示框、代码折叠和一个可以直接调字号的 MDX 组件。
- [搜索](https://azusaaa.com/awai/search/?q=%E9%95%BF%E4%BB%A3%E7%A0%81%E6%8A%98%E5%8F%A0)可以直接跳到文章里的一节。喜欢用阅读器的话，也可以订阅 [RSS](https://azusaaa.com/awai/rss.xml) 或 [Atom](https://azusaaa.com/awai/atom.xml)。
- [项目](https://azusaaa.com/awai/projects/)、[相册](https://azusaaa.com/awai/gallery/)、[动态](https://azusaaa.com/awai/dynamic/)等栏目可以单独开关，在 `site/sections.ts` 里选要用的就好。演示站的留言只保存在自己的浏览器里，接入 Twikoo 或 Giscus 后就能公开留言。

[全部功能](docs/features.md) · [手机端预览](docs/preview/mobile.webp)

## 部署

使用 GitHub Pages 时，在仓库的 **Settings → Pages** 里把 **Source** 设为 **GitHub Actions**。推送到 `main` 后会按 Pages 分配的域名和路径构建，也可以在 **Actions → Deploy to GitHub Pages** 手动运行。

其他静态托管请先在 `site/config.yaml` 填好域名和部署路径，然后运行 `npm run build`，上传生成的 `dist/`。想在本地检查成品，可以接着运行 `npm run preview`。

## 致谢

Awai 从 [AstroWind](https://github.com/arthelokyo/astrowind) 改起，沿用了它的页面布局、导航和构建集成。文章提示框、全文订阅、部分评论组件，以及动态和番组页，沿用了 [Firefly](https://github.com/CuteLeaf/Firefly) 的实现。Firefly 本身基于 [Fuwari](https://github.com/saicaca/fuwari)。谢谢这些项目的作者和贡献者。

[Pagefind](https://pagefind.app/) 负责静态搜索，[Expressive Code](https://expressive-code.com/) 渲染代码块，[PhotoSwipe](https://photoswipe.com/) 用来查看大图。

主题代码使用 [MIT 许可](LICENSE.md)。第三方声明收在 [licenses/](licenses/)，演示图片的来源见[资源说明](docs/assets.md)。
