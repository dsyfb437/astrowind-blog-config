import { preset } from './preset';

export const sectionTitles = {
  guide: '主题文档',
  about: '关于本站',
  projects: '项目',
  dynamic: '动态',
  gallery: '相册',
  bangumi: '番组计划',
  friends: '友链',
  booknav: '书签',
  guestbook: '留言',
  sponsor: '支持',
} as const;
export type Section = keyof typeof sectionTitles;
export const enabledSections: Section[] =
  preset === 'minimal'
    ? ['about']
    : ['guide', 'about', 'projects', 'dynamic', 'gallery', 'bangumi', 'friends', 'booknav', 'guestbook', 'sponsor'];

export const profile = {
  introduction:
    preset === 'demo' ? '这里是 Awai 的演示站。Awai（あわい）取自日语里的「間」，指两样东西之间的空间。' : '',
  founded: preset === 'demo' ? '2026-12-02' : '',
  contactEmail: '',
  timezone: 'Asia/Shanghai',
  timeline:
    preset === 'minimal'
      ? []
      : [
          { date: '2026-12-02', text: '从个人博客整理出第一版 beta。' },
          { date: '2026-12-05', text: '主题定名为 Awai，演示站上线。' },
        ],
  // 本地或 HTTPS 图片均可；live 填会生成最新卡面的图片服务，页面每次进入都会重新请求。
  cards:
    preset === 'minimal'
      ? []
      : ([
          { title: '公开文章', href: '/archive', image: 'api/cards/writing.svg', live: 'api/cards/writing.svg' },
          { title: '文章分类', href: '/categories', image: 'api/cards/shelf.svg', live: 'api/cards/shelf.svg' },
        ] as { title: string; href: string; image: string; live?: string }[]),
};
export const directory = {
  friends: [
    { title: 'Astro', url: 'https://astro.build/', description: '构建这个博客所用的框架。', group: '开源' },
    { title: '维基文库', url: 'https://zh.wikisource.org/', description: '可以在线阅读的中文原典。', group: '阅读' },
  ],
  booknav: [
    {
      title: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/zh-CN/',
      description: '浏览器、HTML 和 CSS。',
      group: '开发',
    },
    {
      title: 'Astro 文档',
      url: 'https://docs.astro.build/zh-cn/',
      description: '内容集合、路由和部署。',
      group: '开发',
    },
    { title: 'KaTeX', url: 'https://katex.org/docs/supported', description: 'KaTeX 支持的函数和符号。', group: '写作' },
  ],
};
export const albums = [
  {
    slug: 'desk-and-window',
    title: '示例相册',
    date: '2026-11-18',
    tags: ['日常'],
    photos: [
      { src: 'media/notebook.webp', alt: '窗边摊开的空白笔记本和一支蓝色钢笔' },
      { src: 'media/evening.webp', alt: '雨后街角亮起的三扇窗' },
    ],
  },
];
export const activity = {
  itemsPerPage: 2,
  source: '',
  showComments: true,
  memos: { enable: false, apiUrl: '', parent: '' },
};
export const bangumi: {
  userId: string;
  apiUrl: string;
  subjectBaseUrl: string;
  mode: 'static' | 'dynamic';
  categories: Record<'book' | 'anime' | 'music' | 'game' | 'real', boolean>;
  categoryOrder: ('book' | 'anime' | 'music' | 'game' | 'real')[];
} = {
  userId: '',
  apiUrl: 'https://api.bgm.tv',
  subjectBaseUrl: 'https://bgm.tv/subject/',
  mode: 'dynamic',
  categories: { book: true, anime: true, music: false, game: false, real: false },
  categoryOrder: ['anime', 'book'],
};
export const support = {
  description: '主题的问题和建议可以在 GitHub 反馈。',
  methods: [{ name: '主题仓库', href: 'https://github.com/dsyfb437/astro-theme-awai' }] as {
    name: string;
    href: string;
  }[],
};
export const demoComments = preset === 'demo';
export const generateOgImages = true;
