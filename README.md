# 个人网站

纯静态网站，没有构建步骤，也不需要服务器。双击 `index.html` 就能在浏览器里预览，之后可以直接托管到 GitHub Pages、Vercel 或 Cloudflare Pages。

## 目录结构

```
index.html              页面骨架，只负责引入文件
data/content.js         全站内容：文字、照片列表、板块顺序（平时只改这个文件）
js/core.js              板块注册与页面装配、导航、滚动动效
js/main.js              启动
js/sections/*.js        每个板块一个文件：hero about cv projects quant music photography contact
js/pages.js             帖子列表页和帖子页（#posts、#post-xxx）
js/vendor/marked.min.js 把 Markdown 转成网页的开源库（MIT 许可）
posts/posts.js          帖子清单：标题、日期、标签、简介
posts/*.md              每篇帖子的正文（Markdown）
assets/fonts/           随站托管的字体（由 tools/fetch-fonts.py 生成）
css/base.css            全站通用样式（颜色、字体、导航、标题）
css/sections/*.css      每个板块自己的样式
css/pages.css           帖子列表和帖子页的样式
assets/img/full/        大图（首屏背景、灯箱）
assets/img/thumb/       缩略图（照片墙）
```

## 常见修改

- **改文字**：打开 `data/content.js`。需要中英文两个版本的文字写成 `{ zh: '中文', en: 'English' }`，两种语言一样的直接写字符串。
- **默认语言**：`content.js` 里的 `defaultLang`，现在是 `'en'`（英文）。右上角按钮可以切换。
- **调整板块顺序或隐藏板块**：改 `content.js` 里的 `order` 数组。导航和编号会自动跟着变。Projects 板块目前没写进 `order`，所以不显示。
- **加照片**：大图放 `assets/img/full/`，同名缩略图放 `assets/img/thumb/`，在 `photography.albums` 里对应地点的 `photos` 里加一行。照片墙按地点分块（黄石、智利巴塔哥尼亚、尼亚加拉瀑布、樱花），新地点就在 `albums` 里加一组。首屏背景在 `hero.slides` 里改。
- **音乐**：改 `music.tracks`。每首歌的 `note` 是你自己的一句话描述，想换行就写 `\n`，留空时页面显示占位提示。
- **Quant / 发帖子**：Quant 板块显示最新的几篇帖子（数量是 `content.js` 里的 `quant.latest`），“全部帖子”进入帖子页。发一篇新帖子：
  1. 站内帖子：在 `posts/` 下新建一个 Markdown 文件写正文，然后在 `posts/posts.js` 的数组里加一项（`slug`、`title`、`date`、`tags`、`summary`、`file`）。
  2. 外部链接：只在 `posts/posts.js` 里加一项，把 `file` 换成 `url`，点了会在新标签页打开。
  3. 图片放 `posts/img/`，在 Markdown 里写 `![说明](posts/img/xxx.png)`。
  
  `posts/posts.js` 开头有完整的写法说明。一篇帖子都没有时，Quant 板块显示“敬请期待”。注意：直接双击 `index.html` 本地预览时，浏览器不允许读取 `.md` 文件，帖子正文打不开，放到网站上就正常；本地想看正文可以在这个文件夹里运行 `python3 -m http.server`，然后打开 `http://localhost:8000`。
- **字体**：英文正文是 Times New Roman，首屏中文名、座右铭和每首歌下面的那句话是楷体（霞鹜文楷），各板块的中文小标题是行书 Zhi Mang Xing，唱片下方的引语是笔画更细的行书 Long Cang，Musics 标题下那行小字英文是花体 Pinyon Script、中文是行书。字体文件放在 `assets/fonts/`，随网站一起托管，中文只包含网站里出现过的字。改了中文内容或者发了新帖子后运行一次 `python3 tools/fetch-fonts.py` 重新生成（需要能访问 Google Fonts）；不运行也不会坏，新出现的字会用系统字体显示。

## 新增一个板块

1. 在 `js/sections/` 新建 `xxx.js`，写一个 `Site.register({ id: 'xxx', render: function (data) { return '...'; } })`。
2. 需要样式就在 `css/sections/` 新建 `xxx.css`。
3. 在 `index.html` 里加上这两个文件的 `<link>` 和 `<script>`。
4. 在 `content.js` 的 `order` 里写上 `'xxx'`，并在 `sections` 里加上它的数据（至少要有 `title`）。
