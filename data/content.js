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

  defaultLang: 'en',   /* 每次打开网站时显示的语言：'en' 英文，'zh' 中文。访客切换后只在这一次访问里保持 */

  profile: {
    name: 'Lingfeng (Tim) Zhao',
    nameCn: '赵凌峰',
    brand: 'LZ',
    footerNote: { zh: '照片均由本人拍摄。', en: 'All photos by Tim.' }
  },

  /* 首屏 */
  hero: {
    eyebrow: 'Computer Science · Quant · Photography',
    motto: { zh: '嘘 感受世界的温柔', en: 'Shh. Feel the gentleness of the world.' },
    interval: 7000,
    slides: [
      { photo: 'dusk-reflection', caption: '呐呐呐 · Yellowstone' },
      { photo: 'steam-sunrise',   caption: '嘟嘟嘟 · Yellowstone' },
      { photo: 'lakeside-wind',   caption: '相伴在晚风里 · Yellowstone Lake' },
      { photo: 'misty-walk',      caption: '走向她还是一个人停下 · Yellowstone' },
      { photo: 'river-meadow',    caption: '会想去看看嘛' }
    ]
  },

  /* 帖子页（#posts 列表页、#post-xxx 文章页）上的固定文字 */
  posts: {
    title: 'Posts', titleCn: '帖子',
    all: { zh: '全部帖子', en: 'All posts' },
    home: { zh: '返回主页', en: 'Back to home' },
    loading: { zh: '加载中……', en: 'Loading…' },
    failed: { zh: '正文没有加载出来。如果你是直接双击 index.html 在本地打开的，浏览器不允许读取帖子文件，放到网站上就正常了。', en: 'The post could not be loaded.' },
    empty: { zh: '还没有帖子。', en: 'No posts yet.' }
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
          'My professional interest lies in modeling markets with complex systems built on data with an inherently low signal-to-noise ratio. As an undergraduate, I took part in research on model selection in reinforcement learning.',
          'Outside of work, I enjoy technology, photography, and traveling.'
        ]
      },
      portrait: { src: 'assets/img/portrait.jpg', caption: '' },
      /* 简历链接：中文页面打开中文简历，英文页面打开英文简历。写成 resume: null 就不显示。 */
      resume: { label: { zh: '查看简历 (PDF) ↗', en: 'View Résumé (PDF) ↗' },
                href: { zh: 'assets/Resume_LingfengZhao_CN.pdf', en: 'assets/Resume_LingfengZhao_EN.pdf' } }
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
              zh: '计算机科学与统计学学士、数学学士，<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">伊利诺伊大学厄巴纳-香槟分校</a>',
              en: 'B.S. in Computer Science &amp; Statistics; B.S. in Mathematics, <a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">University of Illinois Urbana-Champaign</a>' },
            when: '2021 — 2025' }
        ] },
        { head: { zh: '工作与研究经历', en: 'Professional Experiences' }, items: [
          { what: {
              zh: '<span class="hl">上海禅龙资产</span>，量化研究员（全职）',
              en: '<span class="hl">Shanghai Zen Dragon Asset Management</span>, Quant Researcher (Full-time)' },
            when: { zh: '2027.01 起', en: 'From 2027.01' } },
          { what: {
              zh: '<span class="hl">上海禅龙资产</span>，量化研究实习生',
              en: '<span class="hl">Shanghai Zen Dragon Asset Management</span>, Quant Research Intern' },
            when: '2026.05 — 2026.12' },
          { what: {
              zh: '<span class="hl">上海禅龙资产</span>，量化研究实习生（暑期）',
              en: '<span class="hl">Shanghai Zen Dragon Asset Management</span>, Quant Research Intern (Summer)' },
            when: '2025.05 — 2025.08' },
          { what: {
              zh: '<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">伊利诺伊大学厄巴纳-香槟分校</a>，强化学习研究',
              en: '<a class="hl" href="https://illinois.edu" target="_blank" rel="noopener">University of Illinois Urbana-Champaign</a>, Reinforcement Learning Researcher' },
            when: '2024.01 — 2024.08' },
          { what: {
              zh: '<span class="hl">北京脑科学与类脑研究所</span>，强化学习研究实习生',
              en: '<span class="hl">Chinese Institute for Brain Research, Beijing</span>, Reinforcement Learning Research Intern' },
            when: '2023.05 — 2023.08' }
        ] },
        { head: { zh: '论文', en: 'Key Publication' }, items: [
          { what: '<a class="hl" href="https://arxiv.org/abs/2502.08021" target="_blank" rel="noopener"><em>Model Selection for Off-policy Evaluation: New Algorithms and Experimental Protocol</em></a>. ' +
                  '<a class="hl" href="https://neurips.cc/virtual/2025/poster/116742" target="_blank" rel="noopener">NeurIPS 2025 (Poster)</a>.',
            when: '2025.12' }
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

    /* Quant：帖子链接列表。帖子本身写在 posts/posts.js（清单）和 posts/*.md（正文）里。
     * 首页这里只显示最新的 latest 篇，“全部帖子”进入专门的帖子页（#posts）。
     * 一篇帖子都没有时，显示下面的“敬请期待”。 */
    quant: {
      nav: { zh: '量化', en: 'Quant' }, title: 'Quant', titleCn: '量化',
      latest: 5,
      soon: { zh: '敬请期待', en: 'Coming soon' },
      soonNote: { zh: '策略、回测与研究笔记，正在整理中。', en: 'Strategies, backtests and research notes are on the way.' }
    },

    /* Musics：点一首歌就开始播放，放完自动下一首 */
    music: {
      nav: { zh: '音乐', en: 'Music' }, title: 'Musics', titleCn: '音乐',
      sub: { zh: '感受在梦中', en: 'Feel it, dream time' },
      firstNumber: 0,   /* 列表从几号开始编号：0 就是 00、01、02……，1 就是 01、02…… */
      /* 想在说明下面再加一行小字（英文花体、中文行书），加一行：subFancy: { zh: '……', en: '……' }, */
      /* 每首歌的写法：
       *   note      你对这首歌的一句话描述（可以写成 { zh, en }）。想换行就写 \n。留空时显示占位提示。
       *   itunesId  Apple Music 上的歌曲编号，页面会用它自动取封面、专辑名和 30 秒官方试听
       *   audio     （可选）你自己有权使用的音频文件路径，如 'assets/audio/xxx.mp3'，填了就优先播放它
       *   cover / album / href  （可选）手动指定封面图、专辑名、完整版链接 */
      notePlaceholder: { zh: '（这里放你对这首歌的一句话）', en: '(your one-line note for this song goes here)' },
      tracks: [
        { title: '无法拥有的人要好好告别', artist: '棱镜乐队', itunesId: 1761943906, note: '“行吧 再见”\n会流泪吗 傻瓜' },
        { title: 'Hotel California', artist: 'Joji', itunesId: 1868663870, note: '沉溺在爱的梦里，海底' },
        { title: 'Here With Me', artist: 'd4vd', itunesId: 1842475577, note: '难受就流泪吧，遗憾 不要憋在心里' },
        { title: '总有一天你会出现在我身边', artist: '棱镜乐队', itunesId: 1761961240, note: '喜欢的人会一直喜欢\n对的人一定会相遇 相拥' },
        { title: '我们想去的地方', artist: '白色海岸', itunesId: 1738194433, note: '一起看日落 看夜里的星月 看世界崩坏' },
        { title: '喜相逢', artist: 'deca joins', itunesId: 1882286630, note: '结束咯 悲伤吗 感受吧' }
      ],
      previewNote: { zh: '30 秒官方试听', en: '30-second official preview' },
      fullLink: { zh: '在 Apple Music 听完整版 ↗', en: 'Listen in full on Apple Music ↗' },
      blockedNote: { zh: '当前环境加载不了试听，正式网站上可以播放。', en: 'Previews cannot load here; they play on the live site.' }
    },

    photography: {
      nav: { zh: '摄影', en: 'Photography' }, title: 'Photography', titleCn: '摄影',
      sub: { zh: '喜欢暗调的照片', en: 'I love dark-toned photos' },
      /* 照片按地点分组。加照片：大图放 assets/img/full/，同名缩略图放 assets/img/thumb/，在对应分组的 photos 里加一行。
         新开一个地点就在 albums 里加一组：{ id, place, note, photos: [...] } */
      albums: [
        {
          id: 'yellowstone', place: { zh: '黄石', en: 'Yellowstone' }, note: { zh: '美国 · 怀俄明', en: 'Wyoming, USA' },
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
            { file: 'elk',             title: '是小鹿和鸟呀' },
            { file: 'forest-elk',      title: '林中小鹿' },
            { file: 'bison-hills',     title: '群牛睡在山峦，梦里群星点点' }
          ]
        },
        {
          /* 2026 年 3 月：Tim 自己调色裁切的成品，只缩小了尺寸 */
          id: 'patagonia', place: { zh: '智利 · 巴塔哥尼亚', en: 'Patagonia, Chile' }, note: { zh: '2026 年 3 月', en: 'March 2026' },
          photos: [
            { file: 'chile-towers',        title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-alpenglow',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-cloud-cap',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-summit-mist',   title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-massif',        title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-horn-peak',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-glacier',       title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-lake-vista',    title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-road-view',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-river-valley',  title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-refugio',       title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-ferry-bay',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-blue-boat',     title: { zh: '智利', en: 'Chile' } },
            { file: 'chile-bird',          title: { zh: '智利', en: 'Chile' } }
          ]
        },
        {
          id: 'niagara', place: { zh: '尼亚加拉瀑布', en: 'Niagara Falls' }, note: { zh: '美国 · 纽约州', en: 'New York, USA' },
          photos: [
            { file: 'niagara-stairs',    title: '走在弯曲的路上会抵达终点嘛' },
            { file: 'niagara-overlook',  title: '我会一直一直一直喜欢你' },
            { file: 'niagara-fort-dusk', title: '让我安静的带在你旁边吧 永远' }
          ]
        },
        {
          id: 'blossoms', place: { zh: '樱花', en: 'Cherry blossoms' }, note: '',
          photos: [
            { file: 'blossom-closeup', title: { zh: '樱花', en: 'Cherry blossoms' } },
            { file: 'blossom-lamp',    title: { zh: '樱花', en: 'Cherry blossoms' } }
          ]
        }
      ]
    },

    contact: {
      nav: { zh: '联系', en: 'Contact' }, title: 'Contact', titleCn: '联系',
      line: { zh: '欢迎联系我探讨量化 / 摄影 / 动漫 / Anything，或者闲聊。', en: 'Feel free to reach out about quant, photography, anime, anything, or just to chat.' },
      base: { zh: '欢迎世界各地的机会。', en: 'Open to opportunities around the world.' },
      background: 'lakeside-wind',
      links: [
        { kind: 'Email', label: 'zhaolingfeng007@gmail.com', href: 'mailto:zhaolingfeng007@gmail.com' },
        { kind: { zh: '手机 · 美国', en: 'Phone · US' }, label: '+1 217 305 1986', href: 'tel:+12173051986' },
        { kind: { zh: '手机 · 中国', en: 'Phone · China' }, label: '+86 182 0131 1322', href: 'tel:+8618201311322' },
        { kind: 'LinkedIn', label: 'linkedin.com/in/timzhao1', href: 'https://www.linkedin.com/in/timzhao1' },
        { kind: 'GitHub', label: 'github.com/TimLingfengZhao', href: 'https://github.com/TimLingfengZhao' }
      ]
    }
  }
};
