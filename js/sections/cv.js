/* Curriculum Vitae：分组清单，左边小标题，右边一条条经历 + 年份 */
Site.register({
  id: 'cv',
  render: function (d, site) {
    var t = site.t;
    return '<div class="cv">' + d.groups.map(function (g) {
      return '<div class="cv__group reveal"><h3 class="cv__head">' + t(g.head) + '</h3><ul class="cv__list">' +
        g.items.map(function (it) {
          return '<li><span class="cv__what">' + t(it.what) + '</span><span class="cv__when">' + t(it.when) + '</span></li>';
        }).join('') + '</ul></div>';
    }).join('') + '</div>' +
    (d.pdf ? '<a class="btn reveal" href="' + d.pdf.href + '" target="_blank" rel="noopener">' + t(d.pdf.label) + '</a>' : '');
  }
});
