<script setup>
import { clearLocal } from '../composables/useLocalStorage.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

function clearAll() {
  clearLocal(['eur', 'bgn', 'total', 'payment', 'payCurrency', 'totalCurrency'])
  location.reload()
}
</script>

<template>
  <a @click="clearAll" :title="t('clear.title')" :aria-label="t('clear.aria-label')">🗑️</a>
</template>
