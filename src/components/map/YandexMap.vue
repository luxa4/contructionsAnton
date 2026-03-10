<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * YandexMap
 * Отдельный компонент Яндекс.Карты с кастомными кнопками zoom.
 *
 * Использует Yandex Maps JavaScript API 2.1.
 * Скрипт API подгружается лениво при первом монтировании компонента.
 */

type YMapInstance = any

const mapContainer = ref<HTMLDivElement | null>(null)
const mapInstance = ref<YMapInstance | null>(null)

// Координаты центра: Россия, г. Вологда
const VOLOGDA_COORDS: [number, number] = [59.220492, 39.891568]

// Общий промис загрузки скрипта, чтобы не подгружать его несколько раз
let ymapsScriptPromise: Promise<void> | null = null

function loadYandexMaps(apiKey: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  const existingYmaps = (window as any).ymaps
  if (existingYmaps && typeof existingYmaps.ready === 'function') {
    // Скрипт уже загружен
    return Promise.resolve()
  }

  if (ymapsScriptPromise) {
    // Загрузка уже идёт
    return ymapsScriptPromise
  }

  ymapsScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    const params = new URLSearchParams({
      apikey: apiKey,
      lang: 'ru_RU',
      load: 'package.full',
    })

    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${params.toString()}`
    script.type = 'text/javascript'
    script.async = true

    script.onload = () => {
      const ymaps = (window as any).ymaps
      if (!ymaps || typeof ymaps.ready !== 'function') {
        reject(new Error('Yandex Maps API не инициализировался корректно'))
        return
      }

      ymaps.ready(() => {
        resolve()
      })
    }

    script.onerror = () => {
      reject(new Error('Не удалось загрузить скрипт Yandex Maps API'))
    }

    document.head.appendChild(script)
  })

  return ymapsScriptPromise
}

function initMap() {
  if (!mapContainer.value) return

  const ymaps = (window as any).ymaps
  if (!ymaps) return

  // Создаём карту без стандартных контролов — только кастомные
  mapInstance.value = new ymaps.Map(
    mapContainer.value,
    {
      center: VOLOGDA_COORDS,
      zoom: 12,
      controls: [],
    },
    {
      suppressMapOpenBlock: true,
    }
  )
}

function zoomIn() {
  const map = mapInstance.value
  if (!map) return
  const currentZoom = map.getZoom()
  map.setZoom(currentZoom + 1, { duration: 200 })
}

function zoomOut() {
  const map = mapInstance.value
  if (!map) return
  const currentZoom = map.getZoom()
  map.setZoom(currentZoom - 1, { duration: 200 })
}

onMounted(async () => {
  // API‑ключ ожидается из env-переменной Vite
  const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY as string | undefined

  if (!apiKey) {
    // Без ключа карта не инициализируется — логируем, но не ломаем страницу
    console.error(
      '[YandexMap] Не задан VITE_YANDEX_MAPS_API_KEY. Карта не будет инициализирована.'
    )
    return
  }

  try {
    await loadYandexMaps(apiKey)
    initMap()
  } catch (error) {
    console.error('[YandexMap] Ошибка инициализации Yandex Maps', error)
  }
})

onBeforeUnmount(() => {
  if (mapInstance.value && typeof mapInstance.value.destroy === 'function') {
    mapInstance.value.destroy()
  }
})
</script>

<template>
  <section class="yandex-map" aria-label="Карта расположения компании в Вологде">
    <div class="yandex-map__container">
      <div ref="mapContainer" class="yandex-map__canvas" />

      <div class="yandex-map__controls" aria-label="Управление масштабом карты">
        <button
          type="button"
          class="yandex-map__zoom-btn yandex-map__zoom-btn--in"
          @click="zoomIn"
        >
          +
        </button>
        <button
          type="button"
          class="yandex-map__zoom-btn yandex-map__zoom-btn--out"
          @click="zoomOut"
        >
          −
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use 'sass:color';
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.yandex-map {
  width: 100%;
}

.yandex-map__container {
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: $color-background-alt;
}

.yandex-map__canvas {
  width: 100%;
  /* Адаптивная высота карты под разные устройства */
  height: 280px;

  @include tablet {
    height: 360px;
  }

  @include desktop {
    height: 420px;
  }
}

.yandex-map__controls {
  position: absolute;
  right: $space-4;
  top: $space-4;
  display: flex;
  flex-direction: column;
  gap: $space-2;
  z-index: $z-tooltip;
}

.yandex-map__zoom-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 6px;
  border: 2px solid $color-border;
  background: $color-background-elevated;
  color: $color-text;
  font-size: $font-size-xl;
  font-weight: $font-weight-semibold;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.5);
  transition:
    background $transition-fast,
    border-color $transition-fast,
    transform $transition-fast,
    box-shadow $transition-fast;

  @include focus-ring-visible;

  &:hover {
    background: color.adjust($color-background-elevated, $lightness: 5%);
    border-color: $color-primary;
    box-shadow: 0 16px 35px rgba(15, 23, 42, 0.7);
    transform: translateY(-1px);
  }
}

.yandex-map__zoom-btn--in {
}

.yandex-map__zoom-btn--out {
}
</style>

