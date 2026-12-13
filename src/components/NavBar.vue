<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { site } from '../data/site'

interface NavLink {
  id: string
  label: string
}

const links: NavLink[] = [
  { id: 'hero', label: '首页' },
  { id: 'story', label: '我们的故事' },
  { id: 'gallery', label: '照片' },
  { id: 'schedule', label: '流程' },
]

const scrolled = ref(false)
const menuOpen = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const close = () => {
  menuOpen.value = false
}
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled }">
    <div class="container nav__inner">
      <a class="nav__brand" href="#hero" @click="close">
        <span class="nav__mono">{{ site.groom.initial }} · {{ site.bride.initial }}</span>
        <span class="nav__brand-text">吉 &amp; 张</span>
      </a>

      <nav class="nav__links" :class="{ 'is-open': menuOpen }">
        <a v-for="l in links" :key="l.id" class="nav__link" :href="'#' + l.id" @click="close">
          {{ l.label }}
        </a>
      </nav>

      <button
        class="nav__toggle"
        :class="{ 'is-open': menuOpen }"
        :aria-expanded="menuOpen"
        aria-label="菜单"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  padding: 18px 0;
  transition: background 0.4s var(--ease), box-shadow 0.4s var(--ease), padding 0.4s var(--ease);
}

.nav--scrolled {
  padding: 12px 0;
  background: rgba(251, 248, 245, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 var(--hairline);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav__mono {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--rose);
  border-radius: 50%;
  font-family: var(--font-display);
  color: var(--rose-deep);
  font-size: 13px;
  letter-spacing: 0.05em;
}

.nav__brand-text {
  font-size: 17px;
  letter-spacing: 0.12em;
}

.nav__links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav__link {
  position: relative;
  font-size: 14px;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
  transition: color 0.3s;
}

.nav__link:hover {
  color: var(--rose-deep);
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 0;
  height: 1px;
  background: var(--rose-deep);
  transform: translateX(-50%);
  transition: width 0.3s var(--ease);
}

.nav__link:hover::after {
  width: 100%;
}

.nav__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 34px;
  height: 34px;
  background: none;
  border: none;
  z-index: 101;
}

.nav__toggle span {
  height: 1.5px;
  width: 100%;
  background: var(--ink);
  transition: transform 0.3s var(--ease), opacity 0.3s var(--ease);
}

.nav__toggle.is-open span:nth-child(1) {
  transform: translateY(7.5px) rotate(45deg);
}

.nav__toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.nav__toggle.is-open span:nth-child(3) {
  transform: translateY(-7.5px) rotate(-45deg);
}

@media (max-width: 768px) {
  .nav__toggle {
    display: flex;
  }

  .nav__links {
    position: fixed;
    inset: 0;
    flex-direction: column;
    justify-content: center;
    gap: 36px;
    background: var(--bg);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.35s var(--ease);
  }

  .nav__links.is-open {
    opacity: 1;
    pointer-events: auto;
  }

  .nav__link {
    font-size: 20px;
    letter-spacing: 0.16em;
  }
}
</style>