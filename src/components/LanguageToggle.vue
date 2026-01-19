<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { getLanguage, setLanguage } = useI18n()
const currentLang = ref('en')

// SAFE INLINE SVGs - Simplified and properly sized
const flags = {
  en: `<svg viewBox='0 0 60 30' style='width:32px;height:20px;display:block;'><rect width='60' height='30' fill='#012169'/><path d='M0,0L60,30M60,0L0,30' stroke='#fff' stroke-width='6'/><path d='M0,0L60,30M60,0L0,30' stroke='#C8102E' stroke-width='4'/><path d='M30,0v30M0,15h60' stroke='#fff' stroke-width='10'/><path d='M30,0v30M0,15h60' stroke='#C8102E' stroke-width='6'/></svg>`,

  bg: `<svg viewBox='0 0 3 2' style='width:32px;height:21px;display:block;'><rect width='3' height='0.667' fill='#fff'/><rect width='3' height='0.667' y='0.667' fill='#00966E'/><rect width='3' height='0.666' y='1.334' fill='#D62612'/></svg>`,

  de: `<svg viewBox='0 0 5 3' style='width:32px;height:21px;display:block;'><rect width='5' height='1' fill='#000'/><rect width='5' height='1' y='1' fill='#D00'/><rect width='5' height='1' y='2' fill='#FFCE00'/></svg>`,

  es: `<svg viewBox='0 0 3 2' style='width:32px;height:21px;display:block;'><rect width='3' height='0.667' fill='#C60B1E'/><rect width='3' height='0.667' y='0.667' fill='#FFC400'/><rect width='3' height='0.666' y='1.334' fill='#C60B1E'/></svg>`,

  fr: `<svg viewBox='0 0 3 2' style='width:32px;height:21px;display:block;'><rect width='1' height='2' fill='#002395'/><rect width='1' height='2' x='1' fill='#fff'/><rect width='1' height='2' x='2' fill='#ED2939'/></svg>`,

  it: `<svg viewBox='0 0 3 2' style='width:32px;height:21px;display:block;'><rect width='1' height='2' fill='#009246'/><rect width='1' height='2' x='1' fill='#fff'/><rect width='1' height='2' x='2' fill='#CE2B37'/></svg>`,

  ru: `<svg viewBox='0 0 3 2' style='width:32px;height:21px;display:block;'><rect width='3' height='0.667' fill='#fff'/><rect width='3' height='0.667' y='0.667' fill='#0039A6'/><rect width='3' height='0.666' y='1.334' fill='#D52B1E'/></svg>`
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'bg', name: 'Български' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'ru', name: 'Русский' }
]

onMounted(() => {
  currentLang.value = getLanguage()
})

function switchLanguage(langCode) {
  if (langCode === currentLang.value) return
  setLanguage(langCode)
  currentLang.value = langCode
  window.location.reload()
}
</script>

<template>
  <div class="language-selector">
    <button
      v-for="lang in languages"
      :key="lang.code"
      class="lang-flag"
      :class="{ active: currentLang === lang.code }"
      :title="lang.name"
      @click="switchLanguage(lang.code)"
      type="button"
    >
      <span class="flag-svg" v-html="flags[lang.code]"></span>
    </button>
  </div>
</template>

<style scoped>
.language-selector {
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin: 15px 0;
}

.lang-flag {
  background: transparent;
  border: 2px solid transparent;
  cursor: pointer;
  opacity: 0.4;
  transition: all 0.2s ease;
  padding: 4px;
  border-radius: 6px;
  line-height: 1;
  user-select: none;
  min-width: 40px;
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.flag-svg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 21px;
}

.flag-svg :deep(svg) {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}

.lang-flag:hover {
  opacity: 1;
  transform: scale(1.15);
  border-color: var(--accent);
}

.lang-flag.active {
  opacity: 1;
  background: rgba(102, 126, 234, 0.15);
  transform: scale(1.1);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  border-color: var(--accent);
}

body.dark .lang-flag.active {
  background: rgba(107, 182, 255, 0.2);
  box-shadow: 0 2px 8px rgba(107, 182, 255, 0.3);
}

@media (max-width: 600px) {
  .flag-svg svg {
    width: 30px;
  }
}
</style>
