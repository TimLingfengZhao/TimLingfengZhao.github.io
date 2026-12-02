/* 首屏：暗调照片轮播 + 视差 + 座右铭打字机
 * 英文名是 Times New Roman，中文名和中文座右铭是楷体。 */
Site.register({
  id: 'hero',
  _timers: [], _onScroll: null,

  destroy: function () {
    this._timers.forEach(function (id) { clearInterval(id); clearTimeout(id); });
    this._timers = [];
    if (this._onScroll) window.removeEventListener('scroll', this._onScroll);
  },

  mount: function (el, d, site) {
    var self = this, p = site.content.profile, motto = site.t(d.motto), timers = this._timers;
    el.innerHTML =
      '<div class="hero__slides">' + d.slides.map(function (s, i) {
        return '<div class="hero__slide' + (i ? '' : ' is-active') + '" style="background-image:url(\'' + site.photo(s.photo) + '\')"></div>';
      }).join('') + '</div><div class="hero__veil"></div>' +
      '<div class="hero__content">' +
        '<p class="hero__eyebrow reveal">' + site.t(d.eyebrow) + '</p>' +
        '<h1 class="hero__name reveal">' + p.name + '</h1>' +
        '<p class="hero__cn reveal">' + p.nameCn + '</p>' +
        '<p class="hero__motto hero__motto--' + site.lang + ' reveal"></p>' +
      '</div>' +
      '<a class="hero__down" href="#' + site.content.order[0] + '" aria-label="向下"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>' +
      '<div class="hero__meta"><span class="hero__caption"></span><span class="hero__dots"></span></div>';

    var slides = site.$$('.hero__slide', el), dots = site.$('.hero__dots', el), cap = site.$('.hero__caption', el), cur = 0, timer;
    slides.forEach(function (_, i) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', '第 ' + (i + 1) + ' 张');
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    function go(i) {
      slides[cur].classList.remove('is-active'); dots.children[cur].classList.remove('is-active');
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add('is-active'); dots.children[cur].classList.add('is-active');
      cap.style.opacity = 0;
      timers.push(setTimeout(function () { cap.textContent = d.slides[cur].caption; cap.style.opacity = 1; }, 500));
      clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, d.interval || 7000); timers.push(timer);
    }
    go(0);

    var content = site.$('.hero__content', el), wrap = site.$('.hero__slides', el);
    this._onScroll = function () {
      var y = window.scrollY; if (y > window.innerHeight) return;
      wrap.style.transform = 'translateY(' + y * 0.3 + 'px)';
      content.style.transform = 'translateY(' + y * 0.15 + 'px)';
      content.style.opacity = 1 - y / (window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    this._onScroll();

    var typed = site.$('.hero__motto', el), n = 0;
    timers.push(setTimeout(function tick() {
      typed.textContent = motto.slice(0, ++n);
      if (n < motto.length) timers.push(setTimeout(tick, site.lang === 'zh' ? 130 : 55));
    }, 1300));
  }
});
