<template>
  <div class="hello">
    <h1>{{ message }}</h1>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello World!')
</script>

<style scoped>
.hello {
  font-family: system-ui, sans-serif;
  text-align: center;
  margin-top: 20vh;
  font-size: 4rem;
  color: #2c3e50;
}
</style>
