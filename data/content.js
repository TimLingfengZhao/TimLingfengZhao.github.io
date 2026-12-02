/* =====================================================================
 * 网站的全部内容都在这个文件里。改文字、换照片、调整板块顺序，只需要改这里。
 *
 * 双语写法：凡是需要中英文两个版本的文字，写成 { zh: '中文', en: 'English' }；
 * 两种语言相同的内容直接写一个字符串即可。
 *
 * 新增一个板块的步骤：
 *   1. 在 js/sections/ 下新建 xxx.js（照着 about.js 抄一份最快）
 *   2. 需要样式的话在 css/sections/ 下新建 xxx.css
 *   3. 在 index.html 里加上这两个文件的 <link> / <script>
 *   4. 在下面 order 里写上 'xxx'，并在 sections 里加上它的数据
 * ===================================================================== */
window.SITE_CONTENT = {

  defaultLang: 'zh',

  profile: {
    name: 'Lingfeng (Tim) Zhao',
    nameCn: '赵凌峰',
    brand: 'TZ',
    footerNote: { zh: '照片均由本人拍摄。', en: 'All photos by Tim.' }
  },

  /* 首屏 */
  hero: {
    eyebrow: 'Computer Science · Quant · Photography',
    motto: { zh: '要在灰暗的世界里温柔的做事哦', en: 'Be gentle in what you do, even in a gray world.' },
    interval: 7000,
    slides: [
      { photo: 'dusk-reflection', caption: '呐呐呐 · Yellowstone' },
      { photo: 'steam-sunrise',   caption: '嘟嘟嘟 · Yellowstone' },
      { photo: 'lakeside-wind',   caption: '相伴在晚风里 · Yellowstone Lake' },
      { photo: 'misty-walk',      caption: '走向她还是一个人停下 · Yellowstone' },
      { photo: 'river-meadow',    caption: '会想去看看嘛' }
    ]
  },

  /* 板块顺序：调换这里的顺序，页面和导航会一起变；删掉某一项就是隐藏该板块。
   * projects 板块的代码还在，想恢复时把 'projects' 写回来即可。 */
  order: ['about', 'cv', 'quant', 'music', 'photography', 'contact'],

  sections: {

    about: {
      nav: { zh: '关于', en: 'About' }, title: 'About Me', titleCn: '关于我',
      /* <a class="hl"> 是金色高亮链接，<span class="hl"> 是金色高亮但不带链接 */
      paragraphs: {
        zh: [
          '你好，我是赵凌峰。',
          '我目前在<span class="hl">上海禅龙资产</span>做量化研究员。',
          '此前，我本科毕业于<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">伊利诺伊大学厄巴纳-香槟分校（UIUC）</a>，主修计算机科学与统计学、数学；硕士毕业于<a class="hl" href="https://www.columbia.edu" target="_blank" rel="noopener">哥伦比亚大学</a>运筹学专业。',
          '职业上，我感兴趣的是为天然低信噪比的数据建模，以及搭建复杂系统去观察市场。本科期间，我参与过强化学习中模型选择的研究。',
          '工作之外，我喜欢科技、摄影和旅行。'
        ],
        en: [
          'Hi, I am Lingfeng (Tim) Zhao.',
          'I am currently a Quant Researcher at <span class="hl">Shanghai Zen Dragon Asset Management</span>.',
          'Previously, I graduated from the <a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">University of Illinois Urbana-Champaign</a> with degrees in Computer Science &amp; Statistics and in Mathematics, and then from <a class="hl" href="https://www.columbia.edu" target="_blank" rel="noopener">Columbia University</a> with a master\'s in Operations Research.',
          'My professional interest lies in modeling data with an inherently low signal-to-noise ratio, and in building complex systems to observe the market. As an undergraduate, I took part in research on model selection in reinforcement learning.',
          'Outside of work, I enjoy technology, photography, and traveling.'
        ]
      },
      portrait: { src: 'assets/img/portrait.jpg', caption: '' }
    },

    cv: {
      nav: { zh: '履历', en: 'CV' }, title: 'Curriculum Vitae', titleCn: '履历',
      /* 每一条：what 是内容（可含高亮链接），when 是年份 */
      groups: [
        { head: { zh: '教育经历', en: 'Education' }, items: [
          { what: {
              zh: '运筹学硕士（金融工程方向），<a class="hl" href="https://www.columbia.edu" target="_blank" rel="noopener">哥伦比亚大学</a>',
              en: 'M.S. in Operations Research (Financial Engineering Track), <a class="hl" href="https://www.columbia.edu" target="_blank" rel="noopener">Columbia University</a>' },
            when: '2025 — 2026' },
          { what: {
              zh: '统计与计算机科学学士、数学学士，<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">伊利诺伊大学厄巴纳-香槟分校</a>',
              en: 'B.S. in Statistics &amp; Computer Science; B.S. in Mathematics, <a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">University of Illinois Urbana-Champaign</a>' },
            when: '2025' }
        ] },
        { head: { zh: '工作与研究经历', en: 'Professional Experiences' }, items: [
          { what: {
              zh: '<span class="hl">上海禅龙资产</span>，量化研究员',
              en: '<span class="hl">Shanghai Zen Dragon Asset Management</span>, Quant Researcher' },
            when: { zh: '2025 — 至今', en: '2025 — now' } },
          { what: {
              zh: '<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">伊利诺伊大学厄巴纳-香槟分校</a>，强化学习研究（导师：Nan Jiang 教授）',
              en: '<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">University of Illinois Urbana-Champaign</a>, Reinforcement Learning Researcher (with Prof. Nan Jiang)' },
            when: '2024' },
          { what: {
              zh: '<span class="hl">北京脑科学与类脑研究所</span>，强化学习研究实习生',
              en: '<span class="hl">Chinese Institute for Brain Research, Beijing</span>, Reinforcement Learning Research Intern' },
            when: '2023' }
        ] },
        { head: { zh: '论文', en: 'Key Publication' }, items: [
          { what: '<em>Model Selection for Off-policy Evaluation: New Algorithms and Experimental Protocol</em>. NeurIPS 2025 (Poster).', when: '2025' }
        ] }
      ],
      /* 简历 PDF 确认好之后放到 assets/ 下，并把下面改成：
       * pdf: { label: { zh: '下载简历 (PDF)', en: 'Download CV (PDF)' }, href: 'assets/CV_LingfengZhao.pdf' } */
      pdf: null
    },

    /* 目前不展示（没写进 order），数据留着备用 */
    projects: {
      nav: 'Projects', title: 'Projects',
      items: [
        { name: 'Quantitative STC', lang: 'Python', href: 'https://github.com/TimLingfengZhao/Quantitative_STC_1', desc: 'First strategy pack.' }
      ]
    },

    /* Quant：先留空。准备好内容后把 comingSoon 改成 false，
     * 页面会显示指标卡片、净值曲线（把回测数据填进 chart.series）和策略列表。 */
    quant: {
      nav: { zh: '量化', en: 'Quant' }, title: 'Quant', titleCn: '量化',
      comingSoon: true,
      soon: { zh: '敬请期待', en: 'Coming soon' },
      soonNote: { zh: '策略、回测与研究笔记，正在整理中。', en: 'Strategies, backtests and research notes are on the way.' },
      intro: '',
      metrics: [
        { label: { zh: '年化收益', en: 'Annual return' }, value: '—' },
        { label: 'Sharpe', value: '—' },
        { label: { zh: '最大回撤', en: 'Max drawdown' }, value: '—' },
        { label: { zh: '回测区间', en: 'Backtest period' }, value: '—' }
      ],
      chart: {
        title: { zh: '累计净值', en: 'Cumulative NAV' },
        strategyName: { zh: '策略', en: 'Strategy' },
        benchmarkName: { zh: '基准', en: 'Benchmark' },
        /* 格式：series: [{ date: '2025-01-02', strategy: 1.00, benchmark: 1.00 }, ...] */
        series: null
      },
      strategies: []
    },

    /* Musics：点一首歌就开始播放，放完自动下一首 */
    music: {
      nav: { zh: '音乐', en: 'Music' }, title: 'Musics', titleCn: '音乐',
      sub: { zh: '我喜欢梦里的感觉，和我相似的人。', en: 'I like the feeling of being in a dream, and people who are like me.' },
      /* 每首歌的写法：
       *   note      你对这首歌的一句话描述（可以写成 { zh, en }）。留空就不显示。
       *   itunesId  Apple Music 上的歌曲编号，页面会用它自动取封面、专辑名和 30 秒官方试听
       *   audio     （可选）你自己有权使用的音频文件路径，如 'assets/audio/xxx.mp3'，填了就优先播放它
       *   cover / album / href  （可选）手动指定封面图、专辑名、完整版链接 */
      notePlaceholder: { zh: '（这里放你对这首歌的一句话）', en: '(your one-line note for this song goes here)' },
      tracks: [
        { title: 'Hotel California', artist: 'Joji', itunesId: 1868663870, note: '' },
        { title: 'Here With Me', artist: 'd4vd', itunesId: 1842475577, note: '' },
        { title: '总有一天你会出现在我身边', artist: '棱镜乐队', itunesId: 1761961240, note: '' },
        { title: '我们想去的地方', artist: '白色海岸', itunesId: 1738194433, note: '' },
        { title: '喜相逢', artist: 'deca joins', itunesId: 1882286630, note: '' }
      ],
      previewNote: { zh: '30 秒官方试听', en: '30-second official preview' },
      fullLink: { zh: '在 Apple Music 听完整版 ↗', en: 'Listen in full on Apple Music ↗' },
      blockedNote: { zh: '当前环境加载不了试听，正式网站上可以播放。', en: 'Previews cannot load here; they play on the live site.' }
    },

    photography: {
      nav: { zh: '摄影', en: 'Photography' }, title: 'Photography', titleCn: '摄影',
      sub: { zh: '黄石，2026 年秋。点击查看大图，← → 切换。', en: 'Yellowstone, Autumn 2026. Click to enlarge, ← → to browse.' },
      /* 加照片：把大图放进 assets/img/full/，缩略图放进 assets/img/thumb/，文件名相同，然后在这里加一行 */
      photos: [
        { file: 'dusk-reflection', title: '呐呐呐' },
        { file: 'canyon-falls',    title: '呼呼呼' },
        { file: 'steam-sunrise',   title: '嘟嘟嘟' },
        { file: 'meadow-stroll',   title: '呼' },
        { file: 'lakeside-wind',   title: '相伴在晚风里' },
        { file: 'misty-walk',      title: '走向她还是一个人停下' },
        { file: 'pale-sun',        title: '浅蓝色的太阳' },
        { file: 'road-trip',       title: '可是啊在旅途中' },
        { file: 'river-meadow',    title: '会想去看看嘛' },
        { file: 'terrace',         title: '冷冷的墙壁' },
        { file: 'elk',             title: '是小鹿和鸟呀' }
      ]
    },

    contact: {
      nav: { zh: '联系', en: 'Contact' }, title: 'Contact', titleCn: '联系',
      line: { zh: '欢迎联系我探讨量化 / 组合管理 / 投资 / 摄影，或者闲聊。', en: 'Feel free to reach out about quant, portfolio management, investing, photography, or just to chat.' },
      base: { zh: 'Base 上海，在美国和中国都享受着生活。', en: 'Based in Shanghai. Enjoy my life in the United States and China.' },
      background: 'lakeside-wind',
      links: [
        { kind: 'Email', label: 'zhaolingfeng007@gmail.com', href: 'mailto:zhaolingfeng007@gmail.com' },
        { kind: 'LinkedIn', label: 'linkedin.com/in/timzhao1', href: 'https://www.linkedin.com/in/timzhao1' },
        { kind: 'GitHub', label: 'github.com/TimLingfengZhao', href: 'https://github.com/TimLingfengZhao' }
      ]
    }
  }
};
