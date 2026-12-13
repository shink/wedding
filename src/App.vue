<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import StorySection from './components/StorySection.vue'
import GallerySection from './components/GallerySection.vue'
import ScheduleSection from './components/ScheduleSection.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="site">
    <NavBar />
    <main>
      <HeroSection />
      <StorySection />
      <GallerySection />
      <ScheduleSection />
    </main>
    <Footer />
  </div>
</template>