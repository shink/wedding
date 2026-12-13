import { createApp, type Directive } from 'vue'
import App from './App.vue'
import './assets/styles/main.css'

// 全局滚动入场动画指令：v-reveal 或 v-reveal="延迟毫秒数"
const revealObservers = new WeakMap<HTMLElement, IntersectionObserver>()

const reveal: Directive<HTMLElement> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    const delay = Number(binding.value) || 0
    if (delay) el.style.transitionDelay = `${delay}ms`

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    revealObservers.set(el, io)
  },
  unmounted(el) {
    revealObservers.get(el)?.disconnect()
  },
}

const app = createApp(App)
app.directive('reveal', reveal)
app.mount('#app')