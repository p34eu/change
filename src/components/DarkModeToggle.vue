<script setup>
import { ref, onMounted } from 'vue'
import { loadDarkMode, toggleDarkMode } from '../composables/useDarkMode.js'

const icon = ref('🌙')

onMounted(() => {
  const isDark = loadDarkMode()
  icon.value = isDark ? '☀️' : '🌙'
})

function toggle() {
  const isDark = toggleDarkMode()
  icon.value = isDark ? '☀️' : '🌙'
}
</script>

<template>
  <a @click="toggle">{{ icon }}</a>
</template>
