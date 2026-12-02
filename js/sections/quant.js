/* Quant：content.js 里 comingSoon 为 true 时只显示“敬请期待”；改成 false 后显示指标卡片 + 净值曲线 + 策略列表
 * 曲线数据来自 content.js 的 quant.chart.series；没填时画一条随机示例曲线并明确标注。 */
Site.register({
  id: 'quant',

  render: function (d, site) {
    var c = d.chart, t = site.t;
    if (d.comingSoon) {
      return '<div class="quant__soon quant__soon--' + site.lang + ' reveal"><span class="quant__soon-big">' + t(d.soon) + '</span>' +
        '<svg class="quant__soon-line" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 44 L60 40 L110 46 L170 30 L220 36 L290 20 L340 28 L410 14 L470 22 L530 8 L600 12"/></svg>' +
        '<p>' + t(d.soonNote) + '</p></div>';
    }
    return (t(d.intro) ? '<p class="quant__intro reveal">' + t(d.intro) + '</p>' : '') +
      '<div class="quant__metrics reveal">' + d.metrics.map(function (m) {
        return '<div class="metric"><span class="metric__label">' + t(m.label) + '</span><span class="metric__value">' + m.value + '</span></div>';
      }).join('') + '</div>' +
      '<div class="quant__panel reveal">' +
        '<div class="quant__panel-head"><h3>' + t(c.title) + '</h3>' +
          '<div class="quant__legend"><span><i class="sw sw--a"></i>' + t(c.strategyName) + '</span><span><i class="sw sw--b"></i>' + t(c.benchmarkName) + '</span></div>' +
          (c.series ? '' : '<span class="quant__demo">' + (site.lang === 'zh' ? '示例数据 · 非真实业绩' : 'Sample data · not real performance') + '</span>') +
        '</div>' +
        '<div class="quant__chart"><div class="quant__tip" hidden></div></div>' +
      '</div>' +
      '<div class="quant__list">' + d.strategies.map(function (s) {
        return '<a class="strategy reveal"' + site.ext(s.href) + '>' +
          '<span class="strategy__name">' + t(s.name) + '</span>' +
          '<span class="strategy__tag">' + t(s.tag) + '</span>' +
          '<span class="strategy__desc">' + t(s.desc) + '</span>' +
          '<span class="strategy__status">' + t(s.status) + '</span></a>';
      }).join('') + '</div>';
  },

  destroy: function () { if (this._onResize) window.removeEventListener('resize', this._onResize); this._onResize = null; },

  init: function (el, d, site) {
    if (d.comingSoon) return;
    var box = site.$('.quant__chart', el), tip = site.$('.quant__tip', el);
    var cfg = { title: site.t(d.chart.title), strategyName: site.t(d.chart.strategyName), benchmarkName: site.t(d.chart.benchmarkName), series: d.chart.series };
    var data = cfg.series || demoSeries();
    var NS = 'http://www.w3.org/2000/svg', A = '#c08a2e', B = '#4f93e0';

    function draw() {
      var old = site.$('svg', box); if (old) box.removeChild(old);
      var W = box.clientWidth, H = Math.max(240, Math.min(380, W * 0.42));
      var m = { l: 46, r: 96, t: 14, b: 30 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      var vals = []; data.forEach(function (p) { vals.push(p.strategy, p.benchmark); });
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), pad = (hi - lo) * 0.08;
      lo -= pad; hi += pad;
      var x = function (i) { return m.l + iw * i / (data.length - 1); };
      var y = function (v) { return m.t + ih * (1 - (v - lo) / (hi - lo)); };
      var path = function (k) { return data.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p[k]).toFixed(1); }).join(''); };

      var h = '';
      for (var t = 0; t <= 4; t++) {                       /* 横向网格与 y 轴刻度 */
        var v = lo + (hi - lo) * t / 4, yy = y(v).toFixed(1);
        h += '<line class="q-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + yy + '" y2="' + yy + '"/>' +
             '<text class="q-axis" x="' + (m.l - 10) + '" y="' + yy + '" dy="4" text-anchor="end">' + v.toFixed(2) + '</text>';
      }
      var step = Math.ceil(data.length / (W < 560 ? 4 : 7)); /* x 轴日期 */
      for (var i = 0; i < data.length - step / 2; i += step) {
        h += '<text class="q-axis" x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="' + (i ? 'middle' : 'start') + '">' + data[i].date.slice(0, 7) + '</text>';
      }
      h += '<path class="q-line" stroke="' + B + '" d="' + path('benchmark') + '"/>' +
           '<path class="q-line" stroke="' + A + '" d="' + path('strategy') + '"/>';

      /* 线尾直接标注（文字用正文色，圆点带身份色），两个标签太近时上下错开 */
      var last = data[data.length - 1], ya = y(last.strategy), yb = y(last.benchmark), la = ya, lb2 = yb;
      if (Math.abs(la - lb2) < 30) { var mid = (la + lb2) / 2, s = la <= lb2 ? -1 : 1; la = mid + s * 15; lb2 = mid - s * 15; }
      var ex = x(data.length - 1);
      [[ya, la, A, cfg.strategyName, last.strategy], [yb, lb2, B, cfg.benchmarkName, last.benchmark]].forEach(function (r) {
        h += '<circle class="q-dot" cx="' + ex + '" cy="' + r[0].toFixed(1) + '" r="4.5" fill="' + r[2] + '"/>' +
             '<text class="q-end" x="' + (ex + 12) + '" y="' + r[1].toFixed(1) + '" dy="-1">' + r[3] + '</text>' +
             '<text class="q-end q-end--num" x="' + (ex + 12) + '" y="' + r[1].toFixed(1) + '" dy="13">' + r[4].toFixed(3) + '</text>';
      });
      h += '<g class="q-hover" visibility="hidden"><line class="q-cross" y1="' + m.t + '" y2="' + (H - m.b) + '"/>' +
           '<circle class="q-dot" r="4.5" fill="' + B + '"/><circle class="q-dot" r="4.5" fill="' + A + '"/></g>' +
           '<rect class="q-hit" x="' + m.l + '" y="' + m.t + '" width="' + iw + '" height="' + ih + '" fill="transparent"/>';

      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', cfg.title + '：' + cfg.strategyName + ' 与 ' + cfg.benchmarkName);
      svg.innerHTML = h; box.appendChild(svg);

      var hover = site.$('.q-hover', svg), cross = site.$('.q-cross', svg), dots = site.$$('.q-hover circle', svg), hit = site.$('.q-hit', svg);
      function move(e) {
        var r = svg.getBoundingClientRect(), px = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
        var i = Math.max(0, Math.min(data.length - 1, Math.round((px - m.l) / iw * (data.length - 1)))), p = data[i], cx = x(i);
        hover.setAttribute('visibility', 'visible');
        cross.setAttribute('x1', cx); cross.setAttribute('x2', cx);
        dots[0].setAttribute('cx', cx); dots[0].setAttribute('cy', y(p.benchmark));
        dots[1].setAttribute('cx', cx); dots[1].setAttribute('cy', y(p.strategy));
        tip.hidden = false;
        tip.innerHTML = '<b>' + p.date + '</b>' +
          '<span><i class="sw sw--a"></i>' + cfg.strategyName + '<em>' + p.strategy.toFixed(3) + '</em></span>' +
          '<span><i class="sw sw--b"></i>' + cfg.benchmarkName + '<em>' + p.benchmark.toFixed(3) + '</em></span>';
        var left = cx + 14; if (left + tip.offsetWidth > W - 4) left = cx - 14 - tip.offsetWidth;
        tip.style.left = left + 'px'; tip.style.top = (m.t + 6) + 'px';
      }
      function leave() { hover.setAttribute('visibility', 'hidden'); tip.hidden = true; }
      hit.addEventListener('mousemove', move); hit.addEventListener('mouseleave', leave);
      hit.addEventListener('touchstart', move, { passive: true }); hit.addEventListener('touchmove', move, { passive: true }); hit.addEventListener('touchend', leave);
    }

    draw();
    var lastW = box.clientWidth, raf;
    this._onResize = function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { if (box.clientWidth !== lastW) { lastW = box.clientWidth; draw(); } });
    };
    window.addEventListener('resize', this._onResize);

    /* 固定种子的随机游走，只用来演示版式 */
    function demoSeries() {
      var seed = 5293, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var gauss = function () { return Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd()); };
      var out = [], s = 1, b = 1, day = new Date(Date.UTC(2025, 0, 2));
      while (out.length < 250) {
        var wd = day.getUTCDay();
        if (wd !== 0 && wd !== 6) {
          out.push({ date: day.toISOString().slice(0, 10), strategy: s, benchmark: b });
          s *= 1 + 0.0013 + gauss() * 0.006; b *= 1 + 0.0002 + gauss() * 0.008;
        }
        day.setUTCDate(day.getUTCDate() + 1);
      }
      return out;
    }
  }
});
