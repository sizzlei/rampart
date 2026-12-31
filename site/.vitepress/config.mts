// Rampart 소개 사이트. .github/workflows/site.yml 이 빌드해 GitHub Pages 에 올린다.
import { defineConfig, type DefaultTheme } from 'vitepress';

const base = '/rampart/';
const site = 'https://sizzlei.github.io' + base;
const repo = 'https://github.com/sizzlei/rampart';

// VitePress 의 기본 slugify 는 한글을 자모로 나눠 `#제목` 링크가 맞지 않는다. 마지막에 다시 합친다.
const slugify = (s: string): string =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’「」<>,.?/]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
    .normalize('NFC');

const sidebar: DefaultTheme.SidebarItem[] = [
  { text: '설명서 홈', link: '/guide' },
  {
    text: '시작하기',
    items: [
      { text: '설치', link: '/getting-started/install' },
      { text: '설치 후 할 일', link: '/getting-started/after-install' },
      { text: '첫 계정 공유하기', link: '/getting-started/first-access' },
    ],
  },
  {
    text: '사용자 화면',
    items: [
      { text: '나의 DB 계정 정보', link: '/using/my-accounts' },
      { text: '키스토어', link: '/using/keystore' },
      { text: '스키마 메타 찾기', link: '/using/schema-search' },
      { text: '대시보드와 알림', link: '/using/dashboard' },
    ],
  },
  {
    text: 'DB와 계정',
    items: [
      { text: 'DB 등록', link: '/databases/register' },
      { text: 'DB 목록과 상세', link: '/databases/manage' },
      { text: '계정 관리', link: '/databases/accounts' },
      { text: '계정 검증', link: '/databases/verify' },
      { text: 'DB 정기 점검', link: '/databases/inspection' },
      { text: '임시 계정 페이지', link: '/databases/temp-pages' },
      { text: '스키마 메타 관리', link: '/databases/schema-meta' },
      { text: '데이터 리포트', link: '/databases/reports' },
    ],
  },
  {
    text: '사용자와 권한',
    items: [
      { text: '그룹과 역할', link: '/access/groups-and-roles' },
      { text: '사용자 등록과 OTP', link: '/access/users' },
      { text: '감사 로그', link: '/access/audit-log' },
      { text: '감사 로그 백업', link: '/access/audit-backup' },
    ],
  },
  {
    text: 'AWS 기능',
    items: [
      { text: '소개와 켜고 끄기', link: '/aws/overview' },
      { text: 'DB 복제', link: '/aws/db-clone' },
      { text: 'Reader와 마스터 비밀번호', link: '/aws/reader-and-master' },
      { text: 'Secret Key', link: '/aws/secrets' },
      { text: '보안 그룹', link: '/aws/security-groups' },
      { text: '운영 리포트', link: '/aws/backup-report' },
      { text: '태그 관리', link: '/aws/tags' },
      { text: 'AWS 권한', link: '/operations/aws' },
    ],
  },
  {
    text: '애드온',
    items: [
      { text: '애드온 소개', link: '/addons/overview' },
      { text: '애드온팩 연결', link: '/addons/connect' },
      { text: 'AWS 목록 수집', link: '/addons/collector' },
      { text: '스키마 메타 수집', link: '/addons/schema-meta' },
      { text: 'AWS 정리와 알림', link: '/addons/regulators' },
      { text: 'Jira 옵션 동기화', link: '/addons/jira' },
    ],
  },
  {
    text: '연동',
    items: [
      { text: '연동 소개와 Slack', link: '/operations/integrations' },
      { text: '조회 API', link: '/integrations/openapi' },
      { text: 'SSO 연동', link: '/integrations/sso' },
      { text: 'AI 도구(MCP)', link: '/integrations/mcp' },
      { text: '데스크톱 앱', link: '/integrations/desktop-apps' },
    ],
  },
  {
    text: '운영',
    items: [
      { text: '실행 방법', link: '/operations/run' },
      { text: '네트워크와 프록시', link: '/operations/network' },
      { text: '시스템 상태', link: '/operations/system-status' },
      { text: '시스템 설정', link: '/operations/settings' },
      { text: '라이센스', link: '/operations/license' },
      { text: '백업과 업그레이드', link: '/operations/backup-upgrade' },
    ],
  },
  { text: '개념', items: [{ text: '보안', link: '/concepts/security' }] },
  { text: '자주 묻는 질문', link: '/faq' },
  { text: '문제 해결', link: '/troubleshooting' },
];

export default defineConfig({
  lang: 'ko-KR',
  title: 'Rampart',
  description: '여러 DB의 계정과 접근 권한을 한곳에서 다루는 설치형 DB 관리 도구입니다.',
  base,
  cleanUrls: true,
  markdown: { anchor: { slugify } },
  sitemap: { hostname: site },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }],
    ['meta', { property: 'og:image', content: site + 'images/og.jpg' }],
    // 랜딩페이지의 움직임을 첫 그림 전에 켠다. JS 가 없으면 숨기는 것도 없다.
    ['script', {}, "document.documentElement.classList.add('rp-js')"],
  ],
  transformPageData(page) {
    const t = page.frontmatter.titleTemplate === false ? page.title : `${page.title} | Rampart`;
    (page.frontmatter.head ??= []).push(
      ['meta', { property: 'og:title', content: t }],
      ['meta', { property: 'og:description', content: page.frontmatter.description ?? page.description }],
    );
  },
  themeConfig: {
    logo: { src: '/favicon.svg', alt: '', width: 24, height: 24 },
    siteTitle: false,
    nav: [
      { text: '설명서', link: '/guide', activeMatch: '^/(?!$|addons/)' },
      { text: '애드온', link: '/addons/overview', activeMatch: '^/addons/' },
      { text: '문의', link: `${repo}/issues` },
    ],
    sidebar,
    outline: { level: [2, 3], label: '이 페이지' },
    docFooter: { prev: '이전', next: '다음' },
    darkModeSwitchLabel: '테마',
    lightModeSwitchTitle: '밝은 화면으로 바꾸기',
    darkModeSwitchTitle: '어두운 화면으로 바꾸기',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    skipToContentLabel: '본문으로 건너뛰기',
    notFound: { title: '없는 페이지입니다', quote: '주소가 바뀌었거나 지워졌습니다. 설명서에서 찾아보세요.', linkText: '처음으로', linkLabel: '처음으로' },
    socialLinks: [{ icon: 'github', link: repo }],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: { noResultsText: '검색 결과가 없습니다.', resetButtonTitle: '지우기', backButtonTitle: '닫기', displayDetails: '자세히 보기', footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' } },
        },
      },
    },
  },
});
