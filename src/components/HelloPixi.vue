<template>
  <div ref="pixiContainer" class="pixi-container"></div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import * as PIXI from 'pixi.js'

const pixiContainer = ref<HTMLDivElement>()

let app: PIXI.Application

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

    const helloWorld = new PIXI.Text({
      text: 'Hello World from PixiJS!',
      style: {
        fontFamily: 'Arial',
        fontSize: 36,
        fill: 0xffffff,
        align: 'center'
      }
    })

    helloWorld.anchor.set(0.5)
    helloWorld.x = app.screen.width / 2
    helloWorld.y = app.screen.height / 2

    app.stage.addChild(helloWorld)
  }
})

onUnmounted(() => {
  if (app) {
    app.destroy(true)
  }
})
</script>

<style scoped>
.pixi-container {
  width: 100%;
  height: 100%;
}
</style>