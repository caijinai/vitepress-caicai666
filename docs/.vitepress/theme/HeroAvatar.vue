<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()

const image = computed(() => {
  const hero = frontmatter.value.hero?.image
  if (!hero || typeof hero === 'string') {
    return {
      src: withBase(typeof hero === 'string' ? hero : '/logo-hero.png'),
      alt: '博客logo'
    }
  }
  return {
    src: withBase(hero.src),
    alt: hero.alt || '博客logo'
  }
})

const heartColors = ['#e25a72', '#f08aa0', '#d94b68', '#ff8fa3', '#c44862']

const hearts = Array.from({ length: 12 }, (_, i) => {
  const leftSide = i % 2 === 0
  const lane = Math.floor(i / 2) % 3
  return {
    id: i,
    left: leftSide ? `${2 + lane * 7}%` : `${78 + lane * 7}%`,
    bottom: `${8 + ((i * 17) % 42)}%`,
    size: `${16 + (i % 4) * 4}px`,
    color: heartColors[i % heartColors.length],
    dur: `${3.6 + (i % 4) * 0.45}s`,
    delay: `${-i * 0.42}s`,
    drift: `${leftSide ? -(8 + (i % 3) * 6) : 8 + (i % 3) * 6}px`,
    rot: `${leftSide ? -10 : 10}deg`,
    rotEnd: `${leftSide ? 14 : -14}deg`
  }
})
</script>

<template>
  <div class="image-src hero-avatar-frame">
    <img class="hero-avatar" :src="image.src" :alt="image.alt" />
    <div class="side-hearts" aria-hidden="true">
      <span
        v-for="heart in hearts"
        :key="heart.id"
        class="side-heart"
        :style="{
          left: heart.left,
          bottom: heart.bottom,
          width: heart.size,
          color: heart.color,
          '--dur': heart.dur,
          '--delay': heart.delay,
          '--drift': heart.drift,
          '--rot': heart.rot,
          '--rot-end': heart.rotEnd
        }"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 21s-6.7-4.35-9.5-8.2C.6 10.2.8 6.7 3.4 4.8 5.5 3.2 8.1 3.6 9.7 5.4L12 8l2.3-2.6c1.6-1.8 4.2-2.2 6.3-.6 2.6 1.9 2.8 5.4.9 8-2.8 3.85-9.5 8.2-9.5 8.2z"
          />
        </svg>
      </span>
    </div>
  </div>
</template>
