/* Musics：左侧唱片，右侧榜单。点一首歌开始播放，再点一次暂停，放完自动下一首。
 * 每首歌可以带一句自己的描述（note），显示在歌名下面和唱片下方。
 * 音频来源：歌曲自带的 audio 文件优先；否则用 itunesId 向 Apple 取 30 秒官方试听、封面和专辑名。 */
Site.register({
  id: 'music',
  _audio: null,

  /* 封面加载出来之前的渐变色，取自黄昏、湖水、松林的色调 */
  palette: [['#d6ad6a', '#7a4a2a'], ['#5f86a8', '#1e2f45'], ['#b9785a', '#3b2030'], ['#7f9a86', '#22332c'], ['#c9b08f', '#4b4136'], ['#8c7fb0', '#2a2440']],

  cover: function (t, i) {
    var p = this.palette[i % this.palette.length];
    return t.cover ? 'url(\'' + t.cover + '\') center/cover' : 'linear-gradient(135deg,' + p[0] + ',' + p[1] + ')';
  },

  destroy: function () { if (this._audio) { this._audio.pause(); this._audio = null; } },

  /* 描述里的换行（\n）在页面上也换行 */
  br: function (s) { return String(s).split('\n').join('<br>'); },

  /* 没写描述时显示占位提示，写了就显示描述 */
  noteHtml: function (tr, d, site) {
    var n = this.br(site.t(tr.note));
    return n ? '<span class="track__note">' + n + '</span>' : '<span class="track__note track__note--empty">' + site.t(d.notePlaceholder) + '</span>';
  },

  render: function (d, site) {
    var self = this, first = d.firstNumber == null ? 1 : d.firstNumber;
    return '<div class="music">' +
      '<div class="music__deck reveal">' +
        '<button class="vinyl" aria-label="播放 / 暂停"><span class="vinyl__disc"><span class="vinyl__label"></span></span><span class="vinyl__arm"></span></button>' +
        '<p class="music__now"><span class="music__now-k"></span><span class="music__now-t"></span><span class="music__now-a"></span></p>' +
        '<p class="music__quote"></p>' +
        '<div class="music__bar"><i></i></div>' +
        '<p class="music__note"></p>' +
      '</div>' +
      '<ol class="tracks">' + d.tracks.map(function (t, i) {
        return '<li class="reveal"><button class="track" data-i="' + i + '">' +
          '<span class="track__num">' + site.pad(i + first) + '</span>' +
          '<span class="track__cover" style="background:' + self.cover(t, i) + '"></span>' +
          '<span class="track__main"><b>' + t.title + '</b><em>' + t.artist + '<span class="track__album">' + (t.album ? ' · ' + t.album : '') + '</span></em>' + self.noteHtml(t, d, site) + '</span>' +
          '<span class="track__state"><span class="track__play">▶</span><span class="track__eq"><i></i><i></i><i></i><i></i></span></span></button></li>';
      }).join('') + '</ol></div>';
  },

  init: function (el, d, site) {
    var self = this, $ = site.$, root = $('.music', el), rows = site.$$('.track', el), tracks = d.tracks, first = d.firstNumber == null ? 1 : d.firstNumber;
    var label = $('.vinyl__label', el), k = $('.music__now-k', el), t = $('.music__now-t', el), a = $('.music__now-a', el);
    var quote = $('.music__quote', el), bar = $('.music__bar i', el), note = $('.music__note', el);
    var audio = this._audio = new Audio(), cur = 0, loaded = '', lookupFailed = false;
    audio.preload = 'none'; audio.volume = 0.7;

    function source(tr) { return tr.audio || tr.preview || ''; }

    function select(i) {
      cur = i; var tr = tracks[i], n = site.t(tr.note);
      rows.forEach(function (r, j) { r.classList.toggle('is-active', j === i); });
      label.style.background = self.cover(tr, i);
      k.textContent = 'No. ' + site.pad(i + first); t.textContent = tr.title;
      a.textContent = tr.artist + (tr.album ? ' · ' + tr.album : '');
      quote.innerHTML = !n ? '' : /[“”"「」]/.test(n) ? self.br(n) : '“' + self.br(n) + '”';   /* 自带引号的句子不再套一层引号 */
      if (tr.audio) note.textContent = '';
      else if (tr.preview) note.innerHTML = site.t(d.previewNote) + (tr.href ? ' · <a href="' + tr.href + '" target="_blank" rel="noopener">' + site.t(d.fullLink) + '</a>' : '');
      else note.textContent = lookupFailed ? site.t(d.blockedNote) : '';
    }

    function play(i) {
      select(i);
      var src = source(tracks[i]);
      if (!src) return;
      if (loaded !== src) { audio.src = src; loaded = src; bar.style.width = '0'; }
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    }
    function toggle(i) { if (i === cur && loaded && !audio.paused) audio.pause(); else play(i); }

    rows.forEach(function (r, i) { r.addEventListener('click', function () { toggle(i); }); });
    $('.vinyl', el).addEventListener('click', function () { toggle(cur); });
    audio.addEventListener('play', function () { root.classList.add('is-playing'); });
    audio.addEventListener('pause', function () { root.classList.remove('is-playing'); });
    audio.addEventListener('timeupdate', function () { if (audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + '%'; });
    audio.addEventListener('ended', function () { play((cur + 1) % tracks.length); });

    select(0);

    /* 用 itunesId 批量取试听地址、封面、专辑名（只取一次，切换语言时复用） */
    function paint() {
      tracks.forEach(function (tr, i) {
        $('.track__cover', rows[i]).style.background = self.cover(tr, i);
        $('.track__album', rows[i]).textContent = tr.album ? ' · ' + tr.album : '';
      });
      select(cur);
    }
    var ids = tracks.filter(function (x) { return x.itunesId && !x.preview; }).map(function (x) { return x.itunesId; });
    if (!ids.length) { paint(); return; }
    var url = 'https://itunes.apple.com/lookup?country=us&id=' + ids.join(',');
    function apply(json) {
      (json.results || []).forEach(function (res) {
        tracks.forEach(function (tr) {
          if (tr.itunesId !== res.trackId) return;
          tr.preview = res.previewUrl;
          tr.album = tr.album || (res.collectionName || '').replace(/ - (Single|EP)$/, '');
          tr.cover = tr.cover || (res.artworkUrl100 || '').replace('100x100bb', '600x600bb');
          tr.href = tr.href || res.trackViewUrl;
        });
      });
      if (self._audio === audio) paint();
    }
    function fail() { lookupFailed = true; if (self._audio === audio) select(cur); }
    function jsonp() {                                   /* fetch 被拦时的后备方案 */
      var cb = '__itunes' + Date.now(), s = document.createElement('script');
      window[cb] = function (json) { apply(json); delete window[cb]; };
      s.src = url + '&callback=' + cb; s.onerror = fail;
      document.head.appendChild(s);
    }
    if (window.fetch) fetch(url).then(function (r) { return r.json(); }).then(apply).catch(jsonp); else jsonp();
  }
});
