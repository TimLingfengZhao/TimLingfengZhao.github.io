/* About Me：左文右图，机构名金色高亮 */
Site.register({
  id: 'about',
  render: function (d, site) {
    var ps = site.t(d.paragraphs) || [];
    return '<div class="about"><div class="about__text">' +
      ps.map(function (p, i) { return '<p class="reveal' + (i ? '' : ' lead') + '">' + p + '</p>'; }).join('') + '</div>' +
      '<figure class="about__photo reveal"><img src="' + d.portrait.src + '" alt="">' +
      (d.portrait.caption ? '<figcaption>' + site.t(d.portrait.caption) + '</figcaption>' : '') + '</figure></div>';
  }
});
