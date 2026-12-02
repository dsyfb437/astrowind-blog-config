---
title: 第一篇笔记
published: 2026-01-01
description: 文章、公式和代码在主题中的排版示例。
category: 示例
tags: [Markdown]
---

## 从这里开始

在这个目录新建 Markdown 文件，就能写下一篇文章。行内公式如 $a^2 + b^2 = c^2$ 可以直接与文字混排。

:::note
小节标题旁的链接可以指向文章的这一段。
:::

## 长代码

下面这个二分查找会返回第一个大于等于目标值的位置。代码默认收起一部分，点「展开」就能看全。

```js
function lowerBound(values, target) {
  let left = 0;
  let right = values.length;

  while (left < right) {
    const middle = left + Math.floor((right - left) / 2);
    if (values[middle] < target) {
      left = middle + 1;
    } else {
      right = middle;
    }
  }

  return left;
}
```
