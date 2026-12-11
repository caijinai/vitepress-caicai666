// docs/.vitepress/theme/index.ts
import type { Theme } from 'vitepress'
// 导入默认主题
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
// 导入自定义组件
import RecentUpdatesCarousel from './RecentUpdatesCarousel.vue'
import HeroAvatar from './HeroAvatar.vue'
// 导入你的自定义样式
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-hero-image': () => h(HeroAvatar)
    })
  },
  enhanceApp({ app }) {
    // 注册全局组件
    app.component('RecentUpdatesCarousel', RecentUpdatesCarousel)
  }
} satisfies Theme