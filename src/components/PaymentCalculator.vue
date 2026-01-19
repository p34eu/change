<script setup>
import { ref, onMounted, computed } from 'vue'
import { calculateChange } from '../composables/usePayment.js'
import { loadLocal, saveLocal } from '../composables/useLocalStorage.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const total = ref(loadLocal('total', ''))
const payment = ref(loadLocal('payment', ''))

const payCurrency = ref(loadLocal('payCurrency', 'лв.'))
const totalCurrency = ref(loadLocal('totalCurrency', 'лв.'))

const changeBGN = ref('0.00')
const changeEUR = ref('0.00')

const copiedBGN = ref(false)
const copiedEUR = ref(false)

const bgnParts = computed(() => {
  const [integer, decimal] = changeBGN.value.split('.')
  return { integer, decimal }
})

const eurParts = computed(() => {
  const [integer, decimal] = changeEUR.value.split('.')
  return { integer, decimal }
})

function recalc() {
  saveLocal('total', total.value)
  saveLocal('payment', payment.value)

  const { changeBGN: bgn, changeEUR: eur } = calculateChange(
    total.value,
    payment.value,
    totalCurrency.value,
    payCurrency.value
  )

  changeBGN.value = bgn.toFixed(2)
  changeEUR.value = eur.toFixed(2)
}

function togglePayCurrency() {
  payCurrency.value = payCurrency.value === 'лв.' ? '€' : 'лв.'
  saveLocal('payCurrency', payCurrency.value)
  recalc()
}

function toggleTotalCurrency() {
  totalCurrency.value = totalCurrency.value === 'лв.' ? '€' : 'лв.'
  saveLocal('totalCurrency', totalCurrency.value)
  recalc()
}

async function copyBGN() {
  try {
    await navigator.clipboard.writeText(changeBGN.value)
    copiedBGN.value = true
    setTimeout(() => {
      copiedBGN.value = false
    }, 1500)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

async function copyEUR() {
  try {
    await navigator.clipboard.writeText(changeEUR.value)
    copiedEUR.value = true
    setTimeout(() => {
      copiedEUR.value = false
    }, 1500)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

onMounted(() => recalc())
</script>

<template>
  <div>

    <div class="payment-row">
      <div class="input-group">
        <label class="input-label">{{ t('calculator.total') }}</label>
        <input type="number" v-model="total" step="0.01" @input="recalc">
      </div>
      <button class="currency-btn" @click="toggleTotalCurrency">{{ totalCurrency }}</button>
    </div>

    <div class="payment-row">
      <div class="input-group">
        <label class="input-label">{{ t('calculator.payment') }}</label>
        <input type="number" v-model="payment" step="0.01" @input="recalc">
      </div>
      <button class="currency-btn" @click="togglePayCurrency">{{ payCurrency }}</button>
    </div>

    <label class="input-label">{{ t('calculator.change') }} <span v-if="copiedBGN || copiedEUR" class="copy-feedback-label">{{ t('calculator.copied') }}</span></label>

    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div class="result-box" @click="copyBGN" :class="{ 'copied': copiedBGN }">
        <div class="result-item">
          <span class="result-value">
            <span class="integer">{{ bgnParts.integer }}</span><span class="decimal">.{{ bgnParts.decimal }}</span>
            <span class="suffix">лв.</span>
          </span>
        </div>
      </div>

      <div class="result-divider">{{ t('calculator.or') }}</div>

      <div class="result-box" @click="copyEUR" :class="{ 'copied': copiedEUR }">
        <div class="result-item">
          <span class="result-value">
            <span class="integer">{{ eurParts.integer }}</span><span class="decimal">.{{ eurParts.decimal }}</span>
            <span class="suffix">€</span>
          </span>
        </div>
      </div>
    </div>

  </div>
</template>
