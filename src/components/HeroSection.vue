<script setup lang="ts">
import Countdown from './Countdown.vue'
import { site, weddingDateParts } from '../data/site'

const { date, weekday } = weddingDateParts(site.weddingTime)
</script>

<template>
  <section id="hero" class="hero">
    <div class="hero__bg" aria-hidden="true"></div>

    <div class="container hero__inner">
      <div class="hero__frame" aria-hidden="true"></div>

      <p class="hero__eyebrow" v-reveal>WEDDING INVITATION · 婚礼请柬</p>

      <div class="hero__monogram" v-reveal="80">
        <span>{{ site.groom.initial }}</span>
        <span class="hero__monogram-amp">&amp;</span>
        <span>{{ site.bride.initial }}</span>
      </div>

      <h1 class="hero__names" v-reveal="140">
        {{ site.groom.zh }} <span class="hero__amp">&amp;</span> {{ site.bride.zh }}
      </h1>

      <p class="hero__names-en" v-reveal="180">{{ site.groom.en }} &amp; {{ site.bride.en }}</p>
      <p class="hero__date" v-reveal="220">{{ date }} · {{ weekday }}</p>

      <div class="hero__countdown"><Countdown /></div>

      <p class="hero__invite" v-reveal="200">诚邀您见证我们的幸福时刻</p>
    </div>

    <a class="hero__scroll" href="#story" aria-label="向下滚动">
      <span class="hero__scroll-mouse"></span>
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(60% 50% at 50% 0%, rgba(243, 227, 223, 0.55), transparent 70%),
    radial-gradient(42% 40% at 50% 100%, rgba(233, 210, 204, 0.4), transparent 72%);
}

.hero__inner {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 132px 24px 96px;
}

.hero__frame {
  position: absolute;
  inset: 20px;
  border: 1px solid var(--hairline);
  pointer-events: none;
}

.hero__frame::before {
  content: '';
  position: absolute;
  inset: 7px;
  border: 1px solid var(--hairline);
  opacity: 0.6;
}

.hero__eyebrow {
  font-family: var(--font-display);
  font-size: 12px;
  letter-spacing: 0.5em;
  text-transform: uppercase;
  color: var(--rose-deep);
  margin-bottom: 30px;
}

.hero__monogram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  font-family: var(--font-display);
  font-size: clamp(34px, 6vw, 48px);
  color: var(--rose-deep);
  margin-bottom: 30px;
}

.hero__monogram-amp {
  font-size: 0.65em;
  font-style: italic;
  color: var(--rose);
}

.hero__names {
  font-size: clamp(34px, 7vw, 64px);
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.25;
}

.hero__amp {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  color: var(--rose);
  font-size: 0.82em;
  margin-inline: 6px;
}

.hero__names-en {
  font-family: var(--font-display);
  letter-spacing: 0.5em;
  font-size: 14px;
  color: var(--ink-soft);
  margin-top: 18px;
  text-transform: uppercase;
}

.hero__date {
  font-size: 19px;
  letter-spacing: 0.14em;
  color: var(--ink);
  margin-top: 28px;
}

.hero__countdown {
  margin-top: 46px;
}

.hero__invite {
  margin-top: 56px;
  font-size: 16px;
  letter-spacing: 0.18em;
  color: var(--ink-soft);
}

.hero__cta {
  margin-top: 24px;
}

.hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  width: 26px;
  height: 42px;
}

.hero__scroll-mouse {
  display: block;
  width: 100%;
  height: 100%;
  border: 1.5px solid var(--rose);
  border-radius: 999px;
  position: relative;
}

.hero__scroll-mouse::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  width: 3px;
  height: 8px;
  background: var(--rose-deep);
  border-radius: 999px;
  transform: translateX(-50%);
  animation: scroll-dot 1.8s var(--ease) infinite;
}

@keyframes scroll-dot {
  0% {
    opacity: 0;
    transform: translate(-50%, 0);
  }
  40% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, 14px);
  }
}

@media (max-width: 640px) {
  .hero__frame {
    inset: 12px;
  }
}
</style>