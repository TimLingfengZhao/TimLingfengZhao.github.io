/* Contact：暗调照片做底。line 是欢迎语，base 是所在地那一句。每个链接可带 kind（小标签，如 Email / GitHub） */
Site.register({
  id: 'contact',
  noAlt: true,
  render: function (d, site) {
    return '<div class="contact__bg" style="background-image:url(\'' + site.photo(d.background) + '\')"></div>' +
      '<p class="contact__line reveal">' + site.t(d.line) + '</p>' +
      (d.base ? '<p class="contact__base reveal">' + site.t(d.base) + '</p>' : '') +
      '<div class="contact__links reveal">' + d.links.map(function (l) {
        var attrs = !l.href ? ' class="ph-link"' : (l.href.indexOf('mailto:') === 0 ? ' href="' + l.href + '"' : site.ext(l.href));
        return '<a' + attrs + '>' + (l.kind ? '<small>' + site.t(l.kind) + '</small>' : '') + '<span>' + site.t(l.label) + '</span></a>';
      }).join('') + '</div>';
  }
});
