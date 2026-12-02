/* About Me：左文右图，机构名金色高亮。resume 是文字下面的简历链接，中英文页面各指向一份 PDF（可选） */
Site.register({
  id: 'about',
  render: function (d, site) {
    var ps = site.t(d.paragraphs) || [], cv = d.resume && site.t(d.resume.href);
    return '<div class="about"><div class="about__text">' +
      ps.map(function (p, i) { return '<p class="reveal' + (i ? '' : ' lead') + '">' + p + '</p>'; }).join('') +
      (cv ? '<a class="btn about__cv reveal" href="' + cv + '" target="_blank" rel="noopener">' + site.t(d.resume.label) + '</a>' : '') + '</div>' +
      '<figure class="about__photo reveal"><img src="' + d.portrait.src + '" alt="">' +
      (d.portrait.caption ? '<figcaption>' + site.t(d.portrait.caption) + '</figcaption>' : '') + '</figure></div>';
  }
});
