/* =====================================================================
 * 帖子清单。Quant 板块和帖子页（#posts）都从这里读，按 date 从新到旧排列。
 *
 * 发一篇新帖子：在下面的数组里加一项即可。有两种写法：
 *
 *   1. 站内帖子（正文是一个 Markdown 文件）
 *      { slug: 'my-first-note',              网址里的名字，只用英文小写、数字和连字符；网址就是 #post-my-first-note
 *        title: '标题',                       也可以写成 { zh: '中文标题', en: 'English title' }
 *        date: '2026-12-10',
 *        tags: ['因子', '回测'],               可以不写；也可以写成 { zh: [...], en: [...] }
 *        summary: '列表里显示的一句话简介',     可以不写
 *        file: 'posts/my-first-note.md' }     正文文件；中英文各一份时写成 { zh: 'posts/a.md', en: 'posts/a.en.md' }
 *
 *   2. 外部链接（公众号、知乎、GitHub、论文等，点了在新标签页打开）
 *      { title: '标题', date: '2026-12-10', tags: ['转载'], summary: '简介', url: 'https://example.com/xxx' }
 *
 * 帖子里要放图片：把图片放进 posts/img/，在 Markdown 里写 ![说明](posts/img/xxx.png)
 * ===================================================================== */
window.SITE_POSTS = [
  {
    slug: 'sample-post',
    title: { zh: '示例帖子：怎么在这里发帖', en: 'Sample post: how to publish here' },
    date: '2026-12-02',
    tags: { zh: ['示例'], en: ['Sample'] },
    summary: { zh: '这是一篇占位的示例，用来看排版效果。发了第一篇真正的帖子之后把它删掉就行。', en: 'A placeholder to preview the layout. Delete it once the first real post is up.' },
    file: 'posts/sample-post.md'
  }
];
