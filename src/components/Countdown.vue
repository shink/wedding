<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { site } from '../data/site'

const target = new Date(site.weddingTime).getTime()
const now = ref(Date.now())
let timer: number | undefined

const update = () => {
  now.value = Date.now()
}

onMounted(() => {
  update()
  timer = window.setInterval(update, 1000)
})
onBeforeUnmount(() => {
  if (timer !== undefined) window.clearInterval(timer)
})

const diff = computed(() => Math.max(0, target - now.value))
const started = computed(() => target - now.value <= 0)

const items = computed(() => [
  { label: '天', value: Math.floor(diff.value / 86400000) },
  { label: '时', value: Math.floor(diff.value / 3600000) % 24 },
  { label: '分', value: Math.floor(diff.value / 60000) % 60 },
  { label: '秒', value: Math.floor(diff.value / 1000) % 60 },
])
</script>

<template>
  <div class="countdown" v-reveal>
    <template v-if="!started">
      <div v-for="it in items" :key="it.label" class="countdown__item">
        <span class="countdown__num">{{ String(it.value).padStart(2, '0') }}</span>
        <span class="countdown__label">{{ it.label }}</span>
      </div>
    </template>
    <p v-else class="countdown__done">我们结婚啦！</p>
  </div>
</template>

<style scoped>
.countdown {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: clamp(18px, 4vw, 34px);
}

.countdown__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 64px;
}

.countdown__num {
  font-family: var(--font-display);
  font-size: clamp(30px, 5vw, 44px);
  font-weight: 500;
  line-height: 1;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.countdown__label {
  margin-top: 10px;
  font-size: 13px;
  letter-spacing: 0.2em;
  color: var(--ink-soft);
}

.countdown__done {
  font-size: 28px;
  letter-spacing: 0.12em;
  color: var(--rose-deep);
}
</style>