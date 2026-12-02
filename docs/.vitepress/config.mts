import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '宋永顺 - 个人工作档案',
  titleTemplate: ':title | ys_data 个人档案',
  description: '常州工业职业技术学院 信息工程学院 专任教师 / 讲师',
  lang: 'zh-CN',
  lastUpdated: true,
  markdown: {
    // 忽略死链接检查，避免 Netlify 部署时构建失败
    ignoreDeadLinks: ['/about/index']
  },
  head: [
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'author', content: '宋永顺' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
  ],
  themeConfig: {
    siteTitle: '个人工作档案',
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about/' },
      { text: '承担课程', link: '/courses/' },
      { text: '参与项目', link: '/projects/' }
    ],
    sidebar: {
      '/about/': [
        { text: '个人基本信息', link: '/about/' },
        { text: '更新记录', link: '/about/#更新记录' }
      ],
      '/courses/': [
        { text: '车路协同系统装调与测试', link: '/courses/' }
      ],
      '/projects/': [
        { text: '校企合作', link: '/projects/' },
        { text: '专业建设（专业带头人）', link: '/projects/#专业建设' },
        { text: '虚拟仿真项目', link: '/projects/#虚拟仿真' },
        { text: '过关赛', link: '/projects/#过关赛' },
        { text: '科研资助材料', link: '/projects/#科研资助材料' }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-username/ys_data' },
      { icon: 'mail', link: 'mailto:ys_song@foxmail.com' }
    ],
    footer: {
      message: '基于 VitePress 构建',
      copyright: '© 2026 宋永顺'
    },
    editLink: {
      pattern: 'https://github.com/your-username/ys_data/edit/main/personal/docs/:path'
    }
  }
})