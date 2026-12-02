# 个人网站

纯静态网站，没有构建步骤，也不需要服务器。双击 `index.html` 就能在浏览器里预览，之后可以直接托管到 GitHub Pages、Vercel 或 Cloudflare Pages。

## 目录结构

```
index.html              页面骨架，只负责引入文件
data/content.js         全站内容：文字、照片列表、板块顺序（平时只改这个文件）
js/core.js              板块注册与页面装配、导航、滚动动效
js/main.js              启动
js/sections/*.js        每个板块一个文件：hero about cv projects quant music photography contact
assets/fonts/           随站托管的字体（由 tools/fetch-fonts.py 生成）
css/base.css            全站通用样式（颜色、字体、导航、标题）
css/sections/*.css      每个板块自己的样式
assets/img/full/        大图（首屏背景、灯箱）
assets/img/thumb/       缩略图（照片墙）
```

## 常见修改

- **改文字**：打开 `data/content.js`。需要中英文两个版本的文字写成 `{ zh: '中文', en: 'English' }`，两种语言一样的直接写字符串。
- **默认语言**：`content.js` 里的 `defaultLang`，现在是 `'zh'`。右上角按钮可以切换。
- **调整板块顺序或隐藏板块**：改 `content.js` 里的 `order` 数组。导航和编号会自动跟着变。Projects 板块目前没写进 `order`，所以不显示。
- **加照片**：大图放 `assets/img/full/`，同名缩略图放 `assets/img/thumb/`，在 `photography.photos` 里加一行。首屏背景在 `hero.slides` 里改。
- **音乐**：改 `music.tracks`。每首歌的 `note` 是你自己的一句话描述，留空时页面显示占位提示。
- **Quant**：现在 `quant.comingSoon` 是 `true`，只显示“敬请期待”。改成 `false` 并把回测数据填进 `quant.chart.series`，就会显示指标卡片、净值曲线和策略列表。
- **字体**：英文正文是 Times New Roman，首屏英文名是花体 Pinyon Script，中文名和座右铭是行书 Zhi Mang Xing。字体文件放在 `assets/fonts/`，随网站一起托管，只包含网站里出现过的字。改了中文内容后运行一次 `python3 tools/fetch-fonts.py` 重新生成（需要能访问 Google Fonts）；不运行也不会坏，新出现的字会用系统字体显示。

## 新增一个板块

1. 在 `js/sections/` 新建 `xxx.js`，写一个 `Site.register({ id: 'xxx', render: function (data) { return '...'; } })`。
2. 需要样式就在 `css/sections/` 新建 `xxx.css`。
3. 在 `index.html` 里加上这两个文件的 `<link>` 和 `<script>`。
4. 在 `content.js` 的 `order` 里写上 `'xxx'`，并在 `sections` 里加上它的数据（至少要有 `title`）。
