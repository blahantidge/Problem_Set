import { defineConfig } from 'vitepress'
import { readdirSync } from 'node:fs'

export function calendarSidebar(language: 'en' | 'zh', mode: 'learning' | 'practice') {
  const root = new URL(`../../en/${mode}/calendar/`, import.meta.url)
  const monthName = new Intl.DateTimeFormat(language, { month: 'long' })
  return readdirSync(root)
    .filter(year => /^\d{4}$/.test(year))
    .sort()
    .map(year => ({
      text: year,
      collapsed: true,
      items: readdirSync(new URL(`${year}/`, root))
        .filter(file => /^(0[1-9]|1[0-2])\.md$/.test(file))
        .sort()
        .map(file => {
          const month = file.slice(0, 2)
          return {
            text: language === 'zh' ? `${Number(month)}月` : monthName.format(new Date(Number(year), Number(month) - 1, 1)),
            link: `/${language}/${mode}/calendar/${year}/${month}`
          }
        })
    }))
}

// https://vitepress.dev/reference/site-config
export const en = defineConfig({
  lang: "en-us",
  description: "Audrey Grant's Daily Bridge Column",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    siteTitle: "Bridge Problem Set",

    nav: [
      {
        text: 'Mode',
        items: [
          { text: 'Learning', link: '/en/learning' },
          { text: 'Practice', link: '/en/practice' }
        ]
      }
    ],

    sidebar: {
      '/en/learning': [
        {
          text: 'Learning Mode',
          items: calendarSidebar('en', 'learning')
        }
      ],

      '/en/practice': [
        {
          text: 'Practice Mode',
          items: calendarSidebar('en', 'practice')
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.yanty.top' }
    ]
  }
})
