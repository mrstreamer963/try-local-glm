<template>
  <div class="container">
    <div class="controls">
      <button @click="regenerateMap">Regenerate Map</button>
      <input type="number" v-model="seedInput" placeholder="Seed" min="0" />
      <button @click="applySeed">Apply Seed</button>
    </div>
    <div ref="pixiContainer" class="pixi-container"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import * as PIXI from 'pixi.js'
import { MapRenderer } from '../services/MapRenderer'
import { MAP_SIZE } from '../maps/mapGenerator'

const pixiContainer = ref<HTMLDivElement>()
const seedInput = ref<string>('')

let app: PIXI.Application | null = null
let mapRenderer: MapRenderer | null = null
let resizeObserver: ResizeObserver | null = null

let isDragging = false
let dragStartX = 0
let dragStartY = 0
let panStartX = 0
let panStartY = 0
let keyState = { w: false, a: false, s: false, d: false }
let animationFrameId: number | null = null
let onMouseWheel: ((e: WheelEvent) => void) | null = null
let onMouseDown: ((e: MouseEvent) => void) | null = null
let onMouseMove: ((e: MouseEvent) => void) | null = null
let onMouseUp: ((e: MouseEvent) => void) | null = null
let onMouseLeave: ((e: MouseEvent) => void) | null = null

const regenerateMap = () => {
  const randomSeed = Math.floor(Math.random() * 10000)
  seedInput.value = String(randomSeed)
  mapRenderer?.generateMapWithSeed(randomSeed)
}

const applySeed = () => {
  const seed = parseInt(seedInput.value) || Date.now()
  mapRenderer?.setSeed(seed)
}

onMounted(async () => {
  if (!pixiContainer.value) return

  const container = pixiContainer.value

  // Вычисляем высоту для канваса
  const computeCanvasHeight = (): number => {
    const controls = container.parentElement?.querySelector('.controls') as HTMLElement | null
    const controlsHeight = controls ? controls.offsetHeight : 0
    return container.clientHeight - controlsHeight
  }

  // Создаем приложение с начальными размерами
  const initialHeight = computeCanvasHeight()
  app = new PIXI.Application()

  await app.init({
    width: container.clientWidth,
    height: initialHeight,
    backgroundColor: 0x1099bb,
    autoDensity: true
  })

  // Добавляем canvas в контейнер (без resizeTo)
  container.style.position = 'relative'
  container.appendChild(app.canvas)

  // Растягиваем canvas до размеров контейнера
  const fitCanvas = () => {
    if (!app || !container) return
    const rect = container.getBoundingClientRect()
    const scaleX = rect.width / app.screen.width
    const scaleY = rect.height / app.screen.height
    const scale = Math.min(scaleX, scaleY)
    app.canvas.style.position = 'absolute'
    app.canvas.style.top = '0'
    app.canvas.style.left = '0'
    app.canvas.style.width = '100%'
    app.canvas.style.height = '100%'
    app.canvas.style.transform = `scale(${scale})`
    app.canvas.style.transformOrigin = 'top left'
  }
  fitCanvas()

  // Создаем MapRenderer
  mapRenderer = new MapRenderer(app, app.screen.width, app.screen.height)

  // Добавляем текстовую информацию
  const infoText = new PIXI.Text({
    text: `Map: ${MAP_SIZE}x${MAP_SIZE} | Biomes: 8 | Path: Red overlay`,
    style: {
      fontFamily: 'Arial',
      fontSize: 14,
      fill: 0xffffff,
      align: 'left'
    }
  })
  infoText.x = 10
  infoText.y = 10
  app.stage.addChild(infoText)

  // Слушаем изменения размера контейнера
  resizeObserver = new ResizeObserver(() => {
    if (!app || !container) return

    const newHeight = computeCanvasHeight()
    // Обновляем размер рендерера без пересоздания приложения
    app.renderer.resize(container.clientWidth, newHeight)
    // Обновляем MapRenderer
    mapRenderer?.resize()
    // Растягиваем canvas по размеру контейнера
    fitCanvas()
  })

  resizeObserver.observe(container)

  // Масштабирование колесиком мыши
  onMouseWheel = (e: WheelEvent) => {
    e.preventDefault()

    if (!app || !mapRenderer) return

    const rect = app.canvas.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const zoomFactor = 1 - e.deltaY * 0.001
    const currentScale = mapRenderer.getScale()
    const newScale = currentScale * zoomFactor

    mapRenderer.setScale(newScale)

    const currentPan = mapRenderer.getPosition()
    mapRenderer.setPan(
      currentPan.x - (mouseX - currentPan.x) * (zoomFactor - 1),
      currentPan.y - (mouseY - currentPan.y) * (zoomFactor - 1)
    )
  }

  container.addEventListener('wheel', onMouseWheel, { passive: false })

  // Перетаскивание мышью (pan)
  onMouseDown = (e: MouseEvent) => {
    if (!app || !mapRenderer) return
    isDragging = true
    dragStartX = e.clientX
    dragStartY = e.clientY
    const pan = mapRenderer.getPosition()
    panStartX = pan.x
    panStartY = pan.y
  }

  onMouseMove = (e: MouseEvent) => {
    if (!isDragging || !app || !mapRenderer) return
    const dx = e.clientX - dragStartX
    const dy = e.clientY - dragStartY
    mapRenderer.setPan(
      panStartX + dx,
      panStartY + dy
    )
  }

  onMouseUp = () => {
    isDragging = false
  }

  onMouseLeave = () => {
    isDragging = false
  }

  container.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
  container.addEventListener('mouseleave', onMouseLeave)

  // Перемещение клавишами WASD
  const panSpeed = 5

  let onKeyboardDown: ((e: KeyboardEvent) => void) | null = null
  let onKeyboardUp: ((e: KeyboardEvent) => void) | null = null

  onKeyboardDown = (e: KeyboardEvent) => {
    const key = e.key.toLowerCase()
    if (keyState[key] !== undefined) {
      e.preventDefault()
      keyState[key] = true
      if (!animationFrameId) {
        const onFrame = () => {
          if (!mapRenderer) return
          const currentPan = mapRenderer.getPosition()
          let newX = currentPan.x
          let newY = currentPan.y
          if (keyState.w) newY += panSpeed
          if (keyState.s) newY -= panSpeed
          if (keyState.a) newX -= panSpeed
          if (keyState.d) newX += panSpeed
          mapRenderer.setPan(newX, newY)
          animationFrameId = requestAnimationFrame(onFrame)
        }
        animationFrameId = requestAnimationFrame(onFrame)
      }
    }
  }

  onKeyboardUp = (e: KeyboardEvent) => {
    const key = e.key.toLowerCase()
    if (keyState[key] !== undefined) {
      keyState[key] = false
    }
  }

  container.addEventListener('keydown', onKeyboardDown)
  container.addEventListener('keyup', onKeyboardUp)
})

onUnmounted(() => {
  if (app) {
    app.destroy()
    app = null
  }
  mapRenderer = null
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  const container = pixiContainer.value
  if (container) {
    if (onMouseWheel) container.removeEventListener('wheel', onMouseWheel)
    if (onMouseDown) container.removeEventListener('mousedown', onMouseDown)
    if (onMouseLeave) container.removeEventListener('mouseleave', onMouseLeave)
    container.removeEventListener('keydown', onKeyboardDown)
    container.removeEventListener('keyup', onKeyboardUp)
  }
  if (onMouseMove) window.removeEventListener('mousemove', onMouseMove)
  if (onMouseUp) window.removeEventListener('mouseup', onMouseUp)
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
  onMouseWheel = null
  onMouseDown = null
  onMouseMove = null
  onMouseUp = null
  onMouseLeave = null
})
</script>

<style scoped>
.container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #000;
}

.pixi-container {
  width: 100%;
  flex: 1;
  min-height: 200px;
  position: relative;
  background-color: #1099bb; /* синий фон канваса */
}

.controls {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 100%;
  box-sizing: border-box;
  z-index: 10;
  position: relative;
}

input {
  width: 80px;
  padding: 5px;
  border: none;
  border-radius: 4px;
}

button {
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  background: #4CAF50;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #45a049;
}
</style>
