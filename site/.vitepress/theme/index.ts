// VitePress 기본 테마에 Rampart 이름과 색, 랜딩페이지(frontmatter `layout: landing`)를 더한다.
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Landing from './Landing.vue';
import Preparing from './Preparing.vue';
import NavInstall from './NavInstall.vue';
import Shot from './Shot.vue';
import './style.css';
import './landing.css';

// 공개하기 전에는 메인페이지에 준비 중 화면을 보인다. 공개할 때 false 로 바꾼다.
const preparing = true;

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-after': () => h('span', { class: 'rp-wordmark' }, 'Rampart'),
      'nav-bar-content-after': () => (preparing ? null : h(NavInstall)),
    }),
  enhanceApp({ app }) {
    app.component('landing', preparing ? Preparing : Landing);
    app.component('Shot', Shot);
  },
} satisfies Theme;
