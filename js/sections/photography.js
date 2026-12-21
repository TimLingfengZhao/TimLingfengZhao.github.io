/* Photography：按地点分组的瀑布流照片墙 + 灯箱 */
Site.register({
  id: 'photography',
  wide: true,
  noAlt: true,
  _lb: null, _onKey: null,

  destroy: function () {
    if (this._lb) { this._lb.remove(); this._lb = null; document.body.style.overflow = ''; }
    if (this._onKey) { document.removeEventListener('keydown', this._onKey); this._onKey = null; }
  },

  render: function (d, site) {
    var albums = d.albums || [{ photos: d.photos || [] }];
    var nav = albums.length > 1 ? '<nav class="album-nav">' + albums.map(function (a) {
      return '<a href="#album-' + a.id + '" data-album="' + a.id + '">' + site.t(a.place) + '<span>' + a.photos.length + '</span></a>';
    }).join('') + '</nav>' : '';
    return nav + albums.map(function (a) {
      var place = site.t(a.place) || '', note = site.t(a.note) || '';
      var head = place ? '<header class="album__head"><h3 class="album__place">' + place + '</h3>' +
        (note ? '<span class="album__note">' + note + '</span>' : '') + '<span class="album__count">' + a.photos.length + '</span></header>' : '';
      return '<section class="album" id="album-' + (a.id || '') + '">' + head + '<div class="gallery">' + a.photos.map(function (p) {
        var title = site.t(p.title);
        return '<a href="' + site.photo(p.file) + '" data-title="' + title + '" data-place="' + place + '"><img loading="lazy" src="' + site.photo(p.file, 'thumb') + '" alt="' + title + '"></a>';
      }).join('') + '</div></section>';
    }).join('');
  },

  init: function (el, d, site) {
    var lb = this._lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = '<button class="lightbox__close" aria-label="关闭">×</button><button class="lightbox__nav lightbox__prev" aria-label="上一张">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure><button class="lightbox__nav lightbox__next" aria-label="下一张">›</button>';
    document.body.appendChild(lb);

    var img = site.$('img', lb), cap = site.$('figcaption', lb), items = site.$$('.gallery a', el), idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      img.style.opacity = 0;
      var src = items[idx].getAttribute('href'), pre = new Image();
      pre.onload = function () { img.src = src; img.style.opacity = 1; };
      pre.src = src;
      var a = items[idx], place = a.dataset.place, title = a.dataset.title;
      cap.textContent = (place ? place + '  ·  ' : '') + (title && place.indexOf(title) === -1 ? title + '  ·  ' : '') + (idx + 1) + ' / ' + items.length;
    }
    function close() { lb.classList.remove('is-open'); document.body.style.overflow = ''; }
    items.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; show(i); });
    });
    site.$('.lightbox__close', lb).addEventListener('click', close);
    site.$('.lightbox__prev', lb).addEventListener('click', function () { show(idx - 1); });
    site.$('.lightbox__next', lb).addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    this._onKey = function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    };
    document.addEventListener('keydown', this._onKey);

    site.$$('.album-nav a', el).forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById('album-' + a.dataset.album);
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
      });
    });
  }
});
