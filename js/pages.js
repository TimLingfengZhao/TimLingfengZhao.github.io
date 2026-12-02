/* =====================================================================
 * 帖子页。帖子清单在 posts/posts.js，固定文字在 content.js 的 posts 里。
 *   #posts         全部帖子的列表页
 *   #post-<slug>   单篇帖子（正文是 Markdown，用 js/vendor/marked.min.js 渲染）
 * 其他地址（#about、#music……）回到主页并滚动到对应板块。
 * 打开帖子页时主页只是被隐藏，所以正在播放的音乐不会断。
 * ===================================================================== */
(function () {
  'use strict';
  var Site = window.Site, cache = {}, onPage = false, homeY = 0, token = 0, markedLoading = null;

  function jump(y) {
    try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); }
  }

  /* Quant 板块和列表页共用的帖子列表 */
  Site.posts = {
    all: function () {
      return (window.SITE_POSTS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    },
    date: function (p) { return String(p.date || '').replace(/-/g, '.'); },
    tags: function (p) { var v = Site.t(p.tags); return v ? [].concat(v) : []; },
    row: function (p) {
      var t = Site.t, out = !!p.url, sum = t(p.summary);
      return '<a class="post-row"' + (out ? Site.ext(p.url) : ' href="#post-' + p.slug + '"') + '>' +
        '<span class="post-row__date">' + Site.posts.date(p) + '</span>' +
        '<span class="post-row__main"><b>' + t(p.title) + '</b>' + (sum ? '<span class="post-row__sum">' + sum + '</span>' : '') + '</span>' +
        '<span class="post-row__tags">' + Site.posts.tags(p).join(' · ') + '</span>' +
        '<span class="post-row__go">' + (out ? '↗' : '→') + '</span></a>';
    },
    list: function (items) { return '<div class="post-list">' + items.map(Site.posts.row).join('') + '</div>'; }
  };

  function listView() {
    var c = Site.content.posts, t = Site.t, items = Site.posts.all();
    return '<div class="container">' +
      '<a class="page__back" href="#quant">← ' + t(c.home) + '</a>' +
      '<h1 class="section__title page__title"><span class="section__name">' + t(c.title) + '</span>' +
        (Site.lang === 'zh' && c.titleCn ? '<span class="section__cn">' + c.titleCn + '</span>' : '') + '</h1>' +
      (items.length ? Site.posts.list(items) : '<p class="post__state">' + t(c.empty) + '</p>') +
    '</div>';
  }

  function postView(p) {
    var c = Site.content.posts, t = Site.t, meta = [Site.posts.date(p)].concat(Site.posts.tags(p)).join(' · ');
    return '<article class="container container--post">' +
      '<a class="page__back" href="#posts">← ' + t(c.all) + '</a>' +
      '<p class="post__meta">' + meta + '</p>' +
      '<h1 class="post__title">' + t(p.title) + '</h1>' +
      '<div class="post__body"><p class="post__state">' + t(c.loading) + '</p></div>' +
      '<a class="page__back page__back--end" href="#posts">← ' + t(c.all) + '</a>' +
    '</article>';
  }

  /* Markdown 渲染库只在第一次打开帖子时才加载 */
  function withMarked(done, fail) {
    if (window.marked) return done();
    if (!markedLoading) {
      markedLoading = { ok: [], bad: [] };
      var s = document.createElement('script');
      s.src = 'js/vendor/marked.min.js';
      s.onload = function () { var q = markedLoading.ok; markedLoading = null; q.forEach(function (f) { f(); }); };
      s.onerror = function () { var q = markedLoading.bad; markedLoading = null; q.forEach(function (f) { f(); }); };
      document.head.appendChild(s);
    }
    markedLoading.ok.push(done); markedLoading.bad.push(fail);
  }

  function loadBody(p) {
    var my = ++token, file = Site.t(p.file), box = Site.$('#page .post__body');
    function fail() { if (my === token) box.innerHTML = '<p class="post__state">' + Site.t(Site.content.posts.failed) + '</p>'; }
    function paint() {
      if (my !== token) return;
      box.innerHTML = window.marked.parse(cache[file]);
      Site.$$('a[href^="http"]', box).forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
      Site.$$('table', box).forEach(function (tb) {              /* 表格太宽时可以横向滚动 */
        var w = document.createElement('div'); w.className = 'post__table';
        tb.parentNode.insertBefore(w, tb); w.appendChild(tb);
      });
    }
    function ready() { withMarked(paint, fail); }
    if (cache[file] != null) return ready();
    if (!window.fetch) return fail();
    fetch(file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (md) { cache[file] = md; ready(); }).catch(fail);
  }

  function parse() {
    var h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) {}
    if (h === 'posts') return { list: true };
    if (h.indexOf('post-') !== 0) return null;
    var slug = h.slice(5), hit = Site.posts.all().filter(function (p) { return p.slug === slug && p.file; })[0];
    return hit ? { post: hit } : { list: true };
  }

  /* keepScroll：切换语言时重新渲染，不动滚动位置 */
  function route(keepScroll) {
    var v = parse(), page = Site.$('#page'), id = location.hash.slice(1);
    if (!v) {
      if (!onPage) return;
      onPage = false; token++;
      document.body.classList.remove('is-page');
      page.innerHTML = '';
      document.title = Site.homeTitle();
      var el = id && id !== 'top' && document.getElementById(id);
      jump(el ? el.getBoundingClientRect().top + window.scrollY : (id === 'top' ? 0 : homeY));
      return;
    }
    if (!onPage) { homeY = window.scrollY; onPage = true; document.body.classList.add('is-page'); }
    page.innerHTML = v.post ? postView(v.post) : listView();
    document.title = (v.post ? Site.t(v.post.title) : Site.t(Site.content.posts.title)) + ' · ' + Site.content.profile.name;
    Site.$$('#navLinks a').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#quant'); });
    if (v.post) loadBody(v.post);
    if (keepScroll !== true) jump(0);
  }

  Site.pages = { route: route };
  window.addEventListener('hashchange', function () { route(); });
})();
