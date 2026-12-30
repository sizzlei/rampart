<script setup lang="ts">
// 화면 사진. public/images 의 <k>.webp(2배)와 <k>-w1440.webp 가운데 필요한 크기만 받는다.
// 누르면 원본이 열린다.
import { withBase } from 'vitepress';
withDefaults(defineProps<{ k: string; alt: string; h?: number; sizes?: string; eager?: boolean }>(), {
  h: 900,
  sizes: '(max-width: 768px) calc(100vw - 48px), 688px',
});
const url = (n: string) => withBase(`/images/${n}.webp`);
</script>

<template>
  <figure class="rp-shot">
    <a :href="url(k)" target="_blank" rel="noopener">
      <img
        :src="url(`${k}-w1440`)"
        :srcset="`${url(`${k}-w1440`)} 1440w, ${url(k)} 2880w`"
        :sizes="sizes"
        :alt="alt"
        width="1440"
        :height="h"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
      />
    </a>
  </figure>
</template>
