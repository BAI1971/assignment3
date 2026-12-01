# Assignment 3 · 个人主页（2025106140 白名睿）

《新媒体交互设计》第 3 次作业。用**传统方式**（语义化 HTML + 手写 CSS + 原生 JS，无框架、无构建）做一个**介绍自己**的个人主页：形象照、爱好、履历成就。

## 在线访问

- 个人主页：<https://bai1971.github.io/assignment3/>（根域名自动跳转到提交目录）
- 3D 交互版（作业 2）：<https://bai1971.github.io/assignment2/>

## 内容

| 板块 | 内容 |
|---|---|
| 首页 | 虚拟形象照、个人简介、4 项爱好（骑行 / 羽毛球 / 健身 / 玩游戏）、概览数字、精选成就、游戏段位 |
| 履历成就 | 18 条，分「主持与现场 / 获奖荣誉 / 组织身份 / 游戏战绩」四组，可按钮筛选 |
| 关于我 | 自述、基本信息、四项爱好展开、形象说明 |
| 话筒前 | 8 场主持 / 播报 / 朗诵经历的时间线 |

## 提交目录（严格按老师规范命名）

```
2025106140白名睿/
├── index.html             首页：形象照 + 爱好 + 概览 + 精选成就 + 段位
├── index01.html           一级页面：履历成就（18 条，四组筛选）
├── index02.html           一级页面：关于我
├── index0101.html         二级页面：话筒前（主持经历时间线）
├── images/                portrait.png（形象照）+ logo.png（favicon）
├── styles/layout.css      全站统一样式表
└── scripts/main.js        主题 / 计数 / 筛选 / 导航高亮
```

仓库根另有：`index.html`（跳转）、`404.html`、`sitemap.xml`。

## 规范自查

- 目录命名 `2025106140白名睿`（学号姓名，无空格无加号）
- 页面命名 `index.html` / 一级 `index01`、`index02` / 二级 `index0101`
- 目录结构含 `images/`、`styles/layout.css`、`scripts/main.js`
- 语义化标签 `<header> <nav> <main> <section> <article> <aside> <figure> <figcaption> <footer>` 全部使用
- HTML / CSS / JS 均带结构注释；明暗主题可切换并记忆
