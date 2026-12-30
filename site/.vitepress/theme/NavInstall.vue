<script setup lang="ts">
// 랜딩페이지에서만 위쪽 막대 끝에 나오는 단추.
import { useData, withBase } from 'vitepress';
const { frontmatter } = useData();
</script>

<template>
  <a v-if="frontmatter.layout === 'landing'" class="rp-navcta" :href="withBase('/getting-started/install')">설치 안내</a>
</template>
