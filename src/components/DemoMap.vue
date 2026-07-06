<template>
  <div class="demo-container">
    <h2>Map Generation Demo</h2>
    <div ref="mapContainer" class="map-container"></div>
    <div class="demo-info">
      <p><strong>Seeds:</strong> Try different seeds to see how the map changes.</p>
      <p><strong>Colors:</strong> Deep Water (blue), Water (light blue), Sand (yellow), Grass (green), Shrub (light green), Forest (dark green), Mountain (gray), High Mountain (white).</p>
      <p><strong>Path:</strong> Red overlay shows the path from top-left to bottom-right, considering terrain costs.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as PIXI from 'pixi.js'
import { MapRenderer } from '../services/MapRenderer'

const mapContainer = ref<HTMLDivElement>()

onMounted(() => {
  if (mapContainer.value) {
    const app = new PIXI.Application()

    app.init({
      width: 500,
      height: 500,
      backgroundColor: 0x1099bb,
      resizeTo: mapContainer.value,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1
    })

    mapContainer.value.appendChild(app.canvas)

    const renderer = new MapRenderer(app, app.screen.width, app.screen.height)

    renderer.generateRandomMap(42)

    const infoText = new PIXI.Text({
      text: 'Demo Map - Seed 42',
      style: {
        fontFamily: 'Arial',
        fontSize: 18,
        fill: 0xffffff,
        align: 'center'
      }
    })

    infoText.anchor.set(0.5)
    infoText.x = app.screen.width / 2
    infoText.y = 20

    app.stage.addChild(infoText)
  }
})
</script>

<style scoped>
.demo-container {
  width: 100%;
  max-width: 600px;
  margin: 20px auto;
  text-align: center;
}

.map-container {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

.demo-info {
  margin-top: 20px;
  text-align: left;
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  color: white;
}

h2 {
  color: white;
}

p {
  color: #ddd;
  font-size: 14px;
}

</style>
