<script setup lang="ts">
import SectionHeading from './SectionHeading.vue'

const count = 6
</script>

<template>
  <section id="gallery" class="section section--alt gallery">
    <div class="container">
      <SectionHeading
        eyebrow="Gallery"
        title="甜蜜瞬间"
        sub="照片素材到位后，替换下面的占位框即可"
      />

      <div class="gallery__grid">
        <figure v-for="n in count" :key="n" class="gallery__frame" v-reveal="(n - 1) * 60">
          <div class="gallery__placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span>照片即将呈现</span>
          </div>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.gallery__frame {
  aspect-ratio: 4 / 5;
  border: 1px dashed var(--rose);
  border-radius: 14px;
  background: var(--surface);
  display: grid;
  place-items: center;
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}

.gallery__frame:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.gallery__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  color: var(--ink-faint);
  font-size: 14px;
  letter-spacing: 0.06em;
}

.gallery__placeholder svg {
  width: 34px;
  height: 34px;
  color: var(--rose);
}

@media (max-width: 768px) {
  .gallery__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 440px) {
  .gallery__grid {
    grid-template-columns: 1fr;
  }
}
</style>