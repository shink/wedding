<script setup lang="ts">
import { site, weddingDateParts } from '../data/site'

const { date, weekday } = weddingDateParts(site.weddingTime)
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__monogram">{{ site.groom.initial }} · {{ site.bride.initial }}</div>
      <p class="footer__names">{{ site.groom.zh }} &amp; {{ site.bride.zh }}</p>
      <p class="footer__date">{{ date }} · {{ weekday }}</p>
      <p class="footer__line">期待您的到来</p>
      <p class="footer__legal">Made with ♥ · 吉元昊 &amp; 张潇丹</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 72px 0 48px;
  background: var(--bg-soft);
  border-top: 1px solid var(--hairline);
  text-align: center;
}

.footer__monogram {
  font-family: var(--font-display);
  font-size: 22px;
  letter-spacing: 0.3em;
  color: var(--rose-deep);
}

.footer__names {
  font-size: 22px;
  letter-spacing: 0.14em;
  margin-top: 16px;
}

.footer__date {
  color: var(--ink-soft);
  margin-top: 10px;
  letter-spacing: 0.1em;
}

.footer__line {
  color: var(--rose-deep);
  letter-spacing: 0.2em;
  margin-top: 22px;
  font-size: 15px;
}

.footer__legal {
  color: var(--ink-faint);
  font-size: 13px;
  margin-top: 30px;
}
</style>