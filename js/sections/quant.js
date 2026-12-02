/* Quant：帖子链接列表。帖子清单在 posts/posts.js，列表的样子和帖子页在 js/pages.js、css/pages.css。
 * 首页只显示最新的几篇（content.js 里的 quant.latest），“全部帖子”进入专门的帖子页 #posts。
 * 一篇帖子都没有时显示“敬请期待”。 */
Site.register({
  id: 'quant',
  render: function (d, site) {
    var t = site.t, all = site.posts.all();
    if (!all.length) {
      return '<div class="quant__soon quant__soon--' + site.lang + ' reveal"><span class="quant__soon-big">' + t(d.soon) + '</span>' +
        '<svg class="quant__soon-line" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 44 L60 40 L110 46 L170 30 L220 36 L290 20 L340 28 L410 14 L470 22 L530 8 L600 12"/></svg>' +
        '<p>' + t(d.soonNote) + '</p></div>';
    }
    return '<div class="reveal">' + site.posts.list(all.slice(0, d.latest || 5)) + '</div>' +
      '<a class="btn reveal" href="#posts">' + t(site.content.posts.all) + ' (' + all.length + ') →</a>';
  }
});
