/* Projects：卡片，鼠标移动时有光斑跟随 */
Site.register({
  id: 'projects',
  render: function (d, site) {
    return '<div class="cards">' + d.items.map(function (p) {
      return '<a class="card reveal"' + site.ext(p.href) + '><span class="card__lang">' + p.lang + '</span><h3>' + p.name + '</h3><p>' + p.desc + '</p><span class="card__arrow">↗</span></a>';
    }).join('') + '</div>';
  },
  init: function (el, d, site) {
    site.$$('.card', el).forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }
});
