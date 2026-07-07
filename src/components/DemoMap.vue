<template>
  <div class="demo-container">
    <h2>Map Generation Demo</h2>
    <div ref="mapContainer" class="map-container" tabindex="0"></div>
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

     // Add mousewheel handler for zooming
     mapContainer.value.addEventListener('wheel', (event) => {
       event.preventDefault()

       const rect = mapContainer.value!.getBoundingClientRect()
       const mouseX = event.clientX - rect.left
       const mouseY = event.clientY - rect.top

       const scaleX = event.deltaY > 0 ? 0.9 : 1.1
       const newScale = Math.max(0.1, Math.min(3.0, renderer.getScale() * scaleX))

       // Compute zoom toward cursor
       const currentScale = renderer.getScale()
       const currentPos = renderer.getPosition()

       const newPos = {
         x: mouseX * (1 - newScale / currentScale) + currentPos.x * newScale / currentScale,
         y: mouseY * (1 - newScale / currentScale) + currentPos.y * newScale / currentScale
       }

       renderer.setScale(newScale)
       renderer.setPan(newPos.x, newPos.y)
     })

     // Add keydown handler for pan with WASD
     mapContainer.value.addEventListener('keydown', (event) => {
       const key = event.key.toLowerCase()
       if (['a', 'w', 's', 'd'].includes(key)) {
         const currentPos = renderer.getPosition()
         const movement = 15 // 15px per press

         let newX = currentPos.x
         let newY = currentPos.y

         if (key === 'w') newY -= movement
         if (key === 's') newY += movement
         if (key === 'a') newX -= movement
         if (key === 'd') newX += movement

         // Limit panning within map boundaries (allow small overflow)
         const mapWidth = 256 * 20 * renderer.getScale()
         const mapHeight = 256 * 20 * renderer.getScale()
         const containerWidth = 500
         const containerHeight = 500

         const minX = 500 - mapWidth // Allow slight overflow
         const maxX = 0
         const minY = 500 - mapHeight
         const maxY = 0

         newX = Math.max(minX, Math.min(maxX, newX))
         newY = Math.max(minY, Math.min(maxY, newY))

         renderer.setPan(newX, newY)
       }
     })
   }
})
</script>

<style scoped>
body {
  margin: 0;
  overflow: hidden;
}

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
  overflow: hidden;
  touch-action: none;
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
