// VitePress 기본 테마에 Rampart 이름과 색, 랜딩페이지(frontmatter `layout: landing`)를 더한다.
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Landing from './Landing.vue';
import NavInstall from './NavInstall.vue';
import Shot from './Shot.vue';
import './style.css';
import './landing.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-after': () => h('span', { class: 'rp-wordmark' }, 'Rampart'),
      'nav-bar-content-after': () => h(NavInstall),
    }),
  enhanceApp({ app }) {
    app.component('landing', Landing);
    app.component('Shot', Shot);
  },
} satisfies Theme;
