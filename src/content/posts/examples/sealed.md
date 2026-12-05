---
title: 给文章加口令
slug: sealed
published: 2026-12-01
description: 读者仍能看到标题和摘要，输入口令后才能展开正文。
category: 写作
tags: [口令]
password: paper
passwordHint: 本页的演示口令是 paper。
---

## 为自己的文章设置口令

在文章开头加入下面两个字段。引号里的口令换成你自己的，提示会显示在输入框下面。

```yaml
password: 'paper'
passwordHint: '本页的演示口令是 paper。'
```

重新构建后，生成的 HTML 保存的是加密后的正文。标题、摘要和提示仍然公开，订阅源只给出受保护的提示。原始 Markdown 里保留着正文和口令，有私密内容时，源码仓库也要设为私有。
