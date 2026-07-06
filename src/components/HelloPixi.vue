<template>
  <div class="container">
    <div ref="pixiContainer" class="pixi-container"></div>
    <div class="controls">
      <button @click="regenerateMap">Regenerate Map</button>
      <input type="number" v-model="seedInput" placeholder="Seed" min="0" />
      <button @click="applySeed">Apply Seed</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, createSignal } from 'vue'
import * as PIXI from 'pixi.js'
import { MapRenderer } from '../services/MapRenderer'

const pixiContainer = ref<HTMLDivElement>()
const seedInput = ref<string>('')

let app: PIXI.Application
let mapRenderer: MapRenderer | null = null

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
  if (pixiContainer.value) {
    app = new PIXI.Application()

    await app.init({
      width: 800,
      height: 600,
      backgroundColor: 0x1099bb,
      resizeTo: pixiContainer.value,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1
    })

    pixiContainer.value.appendChild(app.canvas)

    mapRenderer = new MapRenderer(app, app.screen.width, app.screen.height)

    const infoText = new PIXI.Text({
      text: 'Map: 32x32 | Biomes: 8 | Path: Red overlay',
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
  }
})

onUnmounted(() => {
  if (app) {
    app.destroy(true)
  }
  if (mapRenderer) {
    mapRenderer = null
  }
})
</script>

<style scoped>
.container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.pixi-container {
  width: 100%;
  flex: 1;
}

.controls {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  justify-content: center;
  align-items: center;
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
