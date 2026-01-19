<script setup>
import { onMounted } from 'vue'

// Компоненти
import PaymentCalculator from './components/PaymentCalculator.vue'
import CurrencyConverter from './components/CurrencyConverter.vue'
import DarkModeToggle from './components/DarkModeToggle.vue'
import LanguageToggle from './components/LanguageToggle.vue'
import ClearButton from './components/ClearButton.vue'
import InstallButton from './components/InstallButton.vue'

// Composables
import { loadDarkMode } from './composables/useDarkMode.js'
import { useI18n } from './composables/useI18n.js'

const { t } = useI18n()

onMounted(() => {
  loadDarkMode()
})
</script>

<template>
  <div class="container">

    <!-- Dark mode + Clear -->
    <div class="toggle-dark">
      <DarkModeToggle />
      <ClearButton />
      <InstallButton />
    </div>

    <!-- Payment Calculator -->
    <div class="section">
      <div class="section-title">{{ t('calculator.title') }}</div>
      <PaymentCalculator />
    </div>

    <div class="divider"></div>

    <!-- Converter -->
    <div class="section">
      <div class="section-title">{{ t('converter.title') }}</div>
      <CurrencyConverter />
    </div>

    <div class="divider"></div>

    <!-- Language Selector -->
    <LanguageToggle />

    <div class="footer-note">
      {{ t('footer') }}
    </div>

    <div style="margin-top:10px; text-align:center;">
      <a href="https://github.com/p34eu/change" target="_blank" rel="noopener noreferrer">
        <img src="https://img.shields.io/badge/GitHub-Repo-181717?logo=github&logoColor=white" alt="GitHub Repo" />
      </a>
    </div>

  </div>
</template>
 