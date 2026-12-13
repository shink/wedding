<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  sub?: string
}>()
</script>

<template>
  <div class="heading" v-reveal>
    <span v-if="eyebrow" class="heading__eyebrow">{{ eyebrow }}</span>
    <h2 class="heading__title">{{ title }}</h2>
    <p v-if="sub" class="heading__sub">{{ sub }}</p>
    <div class="heading__divider" aria-hidden="true">
      <span class="heading__line"></span>
      <span class="heading__diamond"></span>
      <span class="heading__line"></span>
    </div>
  </div>
</template>

<style scoped>
.heading {
  text-align: center;
  margin-bottom: 64px;
}

.heading__eyebrow {
  display: block;
  font-family: var(--font-display);
  font-size: 13px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: var(--rose-deep);
  margin-bottom: 16px;
}

.heading__title {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 1.3;
}

.heading__sub {
  margin-top: 14px;
  color: var(--ink-soft);
  font-size: 15px;
  max-width: 560px;
  margin-inline: auto;
}

.heading__divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.heading__line {
  height: 1px;
  width: 46px;
  background: var(--hairline);
}

.heading__diamond {
  width: 8px;
  height: 8px;
  background: var(--rose);
  transform: rotate(45deg);
}
</style>