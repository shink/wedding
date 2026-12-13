<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps<{
  amapKey: string
  securityJsCode: string
  lng: number
  lat: number
  name: string
}>()

const mapEl = ref<HTMLElement | null>(null)
const loading = ref(false)
const failed = ref(false)
const errMsg = ref('')

const notConfigured = !props.amapKey || !props.lng || !props.lat

let scriptTag: HTMLScriptElement | null = null

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('高德地图脚本加载失败'))
    document.head.appendChild(s)
    scriptTag = s
  })
}

async function initMap(): Promise<void> {
  const el = mapEl.value
  if (!el) return
  loading.value = true
  failed.value = false
  errMsg.value = ''
  try {
    if (props.securityJsCode) {
      window._AMapSecurityConfig = { securityJsCode: props.securityJsCode }
    }
    if (!window.AMap) {
      await loadScript(
        `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(props.amapKey)}`
      )
    }
    const map = new window.AMap.Map(el, {
      center: [props.lng, props.lat],
      zoom: 16,
    })
    new window.AMap.Marker({
      position: [props.lng, props.lat],
      title: props.name,
      map,
    })
  } catch (err) {
    console.error(err)
    failed.value = true
    errMsg.value = err instanceof Error ? err.message : String(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (!notConfigured) initMap()
})

onBeforeUnmount(() => {
  scriptTag?.remove()
})
</script>

<template>
  <div class="map">
    <div v-show="!notConfigured && !failed" ref="mapEl" class="map__canvas"></div>

    <div v-if="notConfigured || failed" class="map__empty">
      <span class="map__empty-title">{{ failed ? '地图加载失败' : '地图占位' }}</span>
      <p class="map__empty-text">
        {{ failed
          ? (errMsg || '请检查高德地图 key 与安全密钥配置是否正确。')
          : '在 src/data/site.ts 填入高德 key 与场地经纬度后，这里会自动显示地图。' }}
      </p>
    </div>

    <div v-if="loading" class="map__loading">地图加载中…</div>
  </div>
</template>

<style scoped>
.map {
  position: relative;
}

.map__canvas {
  height: 260px;
  border-radius: 12px;
  overflow: hidden;
}

.map__empty {
  height: 260px;
  border-radius: 12px;
  background: var(--bg-soft);
  border: 1px dashed var(--hairline);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  gap: 8px;
}

.map__empty-title {
  color: var(--ink-soft);
  font-size: 14px;
  letter-spacing: 0.08em;
}

.map__empty-text {
  color: var(--ink-faint);
  font-size: 13px;
  max-width: 360px;
  line-height: 1.7;
  word-break: break-all;
}

.map__loading {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.6);
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 0.08em;
}
</style>