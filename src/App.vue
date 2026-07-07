<template>
  <div id="app">
    <HelloPixi />
  </div>
</template>

<script setup lang="ts">
import HelloPixi from './components/HelloPixi.vue'
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>