<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'
import Amap from './Amap.vue'
import { site } from '../data/site'

const mapReady = Boolean(site.map.amapKey && site.map.lng && site.map.lat)
const navUrl = `https://uri.amap.com/navigation?to=${site.map.lng},${site.map.lat},${encodeURIComponent(site.venue.name)}&mode=car&coordinate=gaode`
</script>

<template>
  <section id="schedule" class="section schedule">
    <div class="container">
      <SectionHeading
        eyebrow="Schedule"
        title="典礼流程"
        sub="婚礼当天的安排，具体时间以实际为准"
      />

      <div class="schedule__wrap">
        <ol class="schedule__list">
          <li v-for="(s, i) in site.schedule" :key="i" class="schedule__item" v-reveal="i * 80">
            <span class="schedule__time">{{ s.time }}</span>
            <div class="schedule__body">
              <h3 class="schedule__title">{{ s.title }}</h3>
              <p class="schedule__desc">{{ s.desc }}</p>
            </div>
          </li>
        </ol>

        <aside class="card schedule__venue" v-reveal>
          <span class="venue__pin" aria-hidden="true">📍</span>
          <h3 class="venue__name">{{ site.venue.name }}</h3>
          <p class="venue__address">{{ site.venue.address }}</p>

          <Amap
            class="schedule__map"
            :amap-key="site.map.amapKey"
            :security-js-code="site.map.securityJsCode"
            :lng="site.map.lng"
            :lat="site.map.lat"
            :name="site.venue.name"
          />

          <a
            v-if="mapReady"
            class="btn btn--outline venue__nav"
            :href="navUrl"
            target="_blank"
            rel="noopener"
          >
            打开导航
          </a>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.schedule__wrap {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 52px;
  align-items: start;
}

.schedule__list {
  list-style: none;
}

.schedule__item {
  display: flex;
  gap: 26px;
  padding: 26px 0;
  border-bottom: 1px solid var(--hairline);
}

.schedule__item:first-child {
  padding-top: 0;
}

.schedule__item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.schedule__time {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 500;
  color: var(--rose-deep);
  min-width: 74px;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.schedule__title {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.schedule__desc {
  color: var(--ink-soft);
  font-size: 14px;
  margin-top: 4px;
}

.schedule__venue {
  padding: 34px 30px;
}

.venue__pin {
  font-size: 30px;
  line-height: 1;
}

.venue__name {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: 0.05em;
  margin-top: 14px;
}

.venue__address {
  color: var(--ink-soft);
  margin-top: 8px;
}

.schedule__map {
  margin-top: 22px;
}

.venue__nav {
  margin-top: 16px;
  width: 100%;
}

@media (max-width: 820px) {
  .schedule__wrap {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>