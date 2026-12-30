<script setup lang="ts">
// 공개하기 전의 메인페이지. 공개할 때는 index.ts 의 `preparing` 을 false 로 바꾸면 Landing.vue 가 나온다.
import { withBase } from 'vitepress';
</script>

<template>
  <div class="rp-landing rp-prep">
    <main id="main">
      <img :src="withBase('/favicon.svg')" alt="" width="48" height="48" />
      <h1>Rampart는 준비 중입니다</h1>
      <p>여러 DB의 계정과 접근 권한을 한곳에서 관리하는 설치형 도구입니다.<br />첫 배포를 시작하면 이 페이지에서 안내합니다.</p>
      <div class="rp-ctas">
        <a class="rp-btn" :href="withBase('/guide')">설명서 보기</a>
        <a class="rp-btn rp-btn--o" href="https://github.com/sizzlei/rampart/issues">문의하기</a>
      </div>
    </main>
  </div>
</template>
