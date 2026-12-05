/* =====================================================================
 * 核心：板块注册表 + 页面装配 + 中英文切换。
 * 每个板块是 js/sections/ 下的一个文件，通过 Site.register({...}) 注册：
 *   id       板块 id，对应 content.js 里 order / sections 的键
 *   wide     true 表示内容区占满整屏宽度（如照片墙），默认限制在居中容器内
 *   render   (data, site) => HTML 字符串
 *   init     (sectionEl, data, site) => 绑定交互（可选）
 *   destroy  () => 切换语言重新渲染前的清理，比如停掉音乐（可选）
 * 板块数据里的 sub 是标题下的一行说明，subFancy 是说明下面再加的一行花体 / 行书小字（都可选）。
 * 文字统一用 site.t(值) 取当前语言：值可以是字符串，也可以是 { zh, en }。
 * ===================================================================== */
(function () {
  'use strict';
  var modules = {}, observers = [];

  var Site = window.Site = {
    content: null,
    lang: 'en',
    register: function (mod) { modules[mod.id] = mod; },
    $: function (s, r) { return (r || document).querySelector(s); },
    $$: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    photo: function (file, size) { return 'assets/img/' + (size || 'full') + '/' + file + '.jpg'; },
    ext: function (href) { return href ? ' href="' + href + '" target="_blank" rel="noopener"' : ''; },
    pad: function (n) { return (n < 10 ? '0' : '') + n; },
    homeTitle: function () { var p = Site.content.profile; return Site.lang === 'zh' ? p.nameCn + ' · ' + p.name : p.name; },
    t: function (v) {
      if (v && typeof v === 'object' && !Array.isArray(v) && ('zh' in v || 'en' in v)) return v[Site.lang] != null ? v[Site.lang] : (v.zh != null ? v.zh : v.en);
      return v == null ? '' : v;
    },

    boot: function () {
      var c = Site.content = window.SITE_CONTENT, $ = Site.$, nav = $('#nav');
      Site.lang = c.defaultLang || 'en';
      /* 每次新打开网站都从默认语言开始；切换后的选择只在这一次访问里记住（刷新、看帖子页不会跳回去） */
      try { var saved = sessionStorage.getItem('site-lang'); if (saved === 'zh' || saved === 'en') Site.lang = saved; } catch (e) {}

      var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 40); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
      $('#navToggle').addEventListener('click', function () { nav.classList.toggle('is-open'); });
      $('#navLinks').addEventListener('click', function (e) { if (e.target.tagName === 'A') nav.classList.remove('is-open'); });
      $('#langToggle').addEventListener('click', function () { Site.setLang(Site.lang === 'zh' ? 'en' : 'zh'); });

      Site.render();
    },

    setLang: function (lang) {
      Site.lang = lang;
      try { sessionStorage.setItem('site-lang', lang); } catch (e) {}
      var y = window.scrollY;
      Site.render();
      window.scrollTo(0, y);
    },

    render: function () {
      var c = Site.content, $ = Site.$, t = Site.t;
      Object.keys(modules).forEach(function (id) { if (modules[id].destroy) modules[id].destroy(); });
      observers.forEach(function (o) { o.disconnect(); }); observers = [];

      document.documentElement.lang = Site.lang === 'zh' ? 'zh-CN' : 'en';
      document.title = Site.homeTitle();
      $('#brand').innerHTML = c.profile.brand + '<span>.</span>';
      $('#langToggle').textContent = Site.lang === 'zh' ? 'EN' : '中文';
      $('#langToggle').setAttribute('aria-label', Site.lang === 'zh' ? 'Switch to English' : '切换到中文');
      $('#footerName').textContent = '© ' + new Date().getFullYear() + ' ' + c.profile.name;
      $('#footerNote').textContent = t(c.profile.footerNote);

      if (modules.hero) modules.hero.mount($('#top'), c.hero, Site);

      var main = $('#app'), navLinks = $('#navLinks'), count = 0;
      main.innerHTML = ''; navLinks.innerHTML = '';
      c.order.forEach(function (id) {
        var mod = modules[id], data = c.sections[id];
        if (!mod || !data) { console.warn('[site] 板块 "' + id + '" 缺少模块文件或数据，已跳过'); return; }
        count++;
        var sec = document.createElement('section'), sub = t(data.sub), fancy = t(data.subFancy);
        sec.id = id;
        sec.className = 'section section--' + id + (count % 2 === 0 && !mod.noAlt ? ' section--alt' : '');
        sec.innerHTML =
          '<div class="container"><h2 class="section__title reveal"><span class="section__num">' + Site.pad(count) + '</span>' +
            '<span class="section__name">' + t(data.title) + '</span>' +
            (Site.lang === 'zh' && data.titleCn ? '<span class="section__cn">' + data.titleCn + '</span>' : '') + '</h2>' +
          (sub || fancy ? '<p class="section__sub reveal">' + sub + (fancy ? '<span class="section__fancy">' + fancy + '</span>' : '') + '</p>' : '') + '</div>' +
          '<div class="section__body' + (mod.wide ? '' : ' container') + '">' + mod.render(data, Site) + '</div>';
        main.appendChild(sec);
        if (mod.init) mod.init(sec, data, Site);

        var li = document.createElement('li');
        li.innerHTML = '<a href="#' + id + '">' + t(data.nav || data.title) + '</a>';
        navLinks.appendChild(li);
      });

      /* 滚动渐显 + 当前板块高亮 */
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      Site.$$('.reveal').forEach(function (el) { io.observe(el); });
      var links = Site.$$('#navLinks a');
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Site.$$('#app > section').forEach(function (s) { spy.observe(s); });
      observers.push(io, spy);

      if (Site.pages) Site.pages.route(true);   /* 帖子页（js/pages.js）：地址是 #posts / #post-xxx 时显示 */
    }
  };
})();
