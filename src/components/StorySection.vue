<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'
import { site } from '../data/site'
</script>

<template>
  <section id="story" class="section story">
    <div class="container">
      <SectionHeading
        eyebrow="Our Story"
        title="我们的故事"
        sub="从相识到相守，每一步都是最好的安排"
      />

      <ol class="story__timeline">
        <li
          v-for="(s, i) in site.story"
          :key="s.year"
          class="story__item"
          :class="{ 'story__item--right': i % 2 === 1 }"
          v-reveal="i * 80"
        >
          <div class="story__year">{{ s.year }}</div>
          <div class="story__content">
            <h3 class="story__title">{{ s.title }}</h3>
            <p class="story__text">{{ s.text }}</p>
          </div>
        </li>
      </ol>

      <p class="story__hint">（故事内容为占位文案，可在 src/data/site.ts 中按真实经历替换）</p>
    </div>
  </section>
</template>

<style scoped>
.story__timeline {
  position: relative;
  max-width: 860px;
  margin-inline: auto;
  padding: 10px 0;
  list-style: none;
}

.story__timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--hairline);
  transform: translateX(-50%);
}

.story__item {
  position: relative;
  width: 50%;
  padding: 0 58px 58px 0;
  text-align: right;
}

.story__item--right {
  margin-left: 50%;
  padding: 0 0 58px 58px;
  text-align: left;
}

.story__item::before {
  content: '';
  position: absolute;
  top: 12px;
  width: 12px;
  height: 12px;
  background: var(--rose);
  border-radius: 50%;
  box-shadow: 0 0 0 5px var(--blush);
}

.story__item:not(.story__item--right)::before {
  right: -6px;
}

.story__item--right::before {
  left: -6px;
}

.story__year {
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 500;
  color: var(--rose-deep);
  line-height: 1;
}

.story__content {
  margin-top: 12px;
}

.story__title {
  font-size: 19px;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.story__text {
  margin-top: 8px;
  color: var(--ink-soft);
  font-size: 15px;
  max-width: 340px;
}

.story__item:not(.story__item--right) .story__text {
  margin-left: auto;
}

.story__hint {
  margin-top: 40px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-faint);
}

@media (max-width: 720px) {
  .story__timeline::before {
    left: 14px;
  }

  .story__item,
  .story__item--right {
    width: 100%;
    margin-left: 0;
    padding: 0 0 42px 46px;
    text-align: left;
  }

  .story__item::before,
  .story__item--right::before {
    left: 9px;
    right: auto;
  }

  .story__item:not(.story__item--right) .story__text {
    margin-left: 0;
  }

  .story__text {
    max-width: none;
  }
}
</style>