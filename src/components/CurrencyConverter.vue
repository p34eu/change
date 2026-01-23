<script setup>
import { ref, onMounted } from 'vue'
import { convertEURtoBGN, convertBGNtoEUR } from '../composables/useConverter.js'
import { loadLocal, saveLocal } from '../composables/useLocalStorage.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const eur = ref(loadLocal('eur', ''))
const bgn = ref(loadLocal('bgn', ''))

function recalcFromEUR() {
  saveLocal('eur', eur.value)
  bgn.value = convertEURtoBGN(parseFloat(eur.value) || 0)
  saveLocal('bgn', bgn.value)
}

function recalcFromBGN() {
  saveLocal('bgn', bgn.value)
  eur.value = convertBGNtoEUR(parseFloat(bgn.value) || 0)
  saveLocal('eur', eur.value)
}

onMounted(() => {
  if (eur.value) recalcFromEUR()
  if (bgn.value) recalcFromBGN()
})
</script>

<template>
  <div class="converter-grid">
    <div class="input-group">
      <label class="input-label">{{ t('converter.eur') }}</label>
      <input type="number" v-model="eur" step="0.01" @input="recalcFromEUR">
    </div>

    <div class="input-group">
      <label class="input-label">{{ t('converter.bgn') }}</label>
      <input type="number" v-model="bgn" step="0.01" @input="recalcFromBGN">
    </div>
  </div>
</template>
