<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const deferredPrompt = ref(null)
const visible = ref(false)
const installed = ref(false)

function showInstructions() {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  const isMac = /Mac/.test(navigator.userAgent)
  const isEdge = /Edg/.test(navigator.userAgent)
  const isFirefox = /Firefox/.test(navigator.userAgent)

  let message
  if (isIOS) {
    message = t('install.ios')
  } else if (isMac) {
    message = t('install.mac')
  } else if (isEdge) {
    message = t('install.edge')
  } else if (isFirefox) {
    message = t('install.firefox')
  } else {
    message = t('install.default')
  }

  alert(message)
}

async function install() {
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)

  if (deferredPrompt.value) {
    try {
      console.log('InstallButton: calling prompt()')
      deferredPrompt.value.prompt()
      const { outcome } = await deferredPrompt.value.userChoice
      console.log('InstallButton: userChoice', outcome)
      deferredPrompt.value = null
      visible.value = false
      installed.value = outcome === 'accepted'
    } catch (err) {
      console.warn('install prompt failed', err)
    }
    return
  }

  if (navigator.share && isMobile) {
    try {
      await navigator.share({
        title: t('install.title'),
        text: t('calculator.title'),
        url: window.location.href
      })
    } catch (err) {
      showInstructions()
    }
    return
  }

  showInstructions()
}

onMounted(() => {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
  if (isStandalone) {
    installed.value = true
    visible.value = false
    return
  }

  // Check if app was previously installed in this browser
  const wasInstalled = localStorage.getItem('pwa-installed') === 'true'
  if (wasInstalled) {
    installed.value = true
    visible.value = false
    return
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    console.log('InstallButton: beforeinstallprompt captured')
    e.preventDefault()
    deferredPrompt.value = e
    visible.value = true
  })

  window.addEventListener('appinstalled', () => {
    installed.value = true
    deferredPrompt.value = null
    visible.value = false
    localStorage.setItem('pwa-installed', 'true')
  })

  try {
    const ua = window.navigator && window.navigator.userAgent
    const isIOS = /iPad|iPhone|iPod/.test(ua)
    const hasWebShare = !!(navigator.share)

    // Only show the install button if the browser provides a supported path:
    // - beforeinstallprompt (captured above)
    // - iOS (user can add via Share sheet)
    // - navigator.share on mobile (we can offer sharing shortcut)
    if (isIOS || hasWebShare) {
      visible.value = true
    }
  } catch (err) {
    // ignore
  }
})
</script>

<template>
  <div v-if="visible && !installed" class="install-wrap">
    <button class="install-floating" @click="install" :title="t('install.title')" :aria-label="t('install.aria-label')">📥 {{ t('install.title') }}</button>
  </div>
</template>

<style scoped>
.install-floating {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  background: var(--button-bg);
  color: var(--button-text);
  border: none;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 1000;
  transition: all 0.3s ease;
  white-space: nowrap;
  min-height: 44px;
  min-width: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.install-floating:hover { transform: translate(-50%, -4px); box-shadow: 0 8px 18px rgba(0,0,0,0.25); }
.install-floating:active { transform: translate(-50%, 2px); }

@media (max-width: 600px) {
  .install-floating {
    padding: 12px 20px;
    font-size: 15px;
    bottom: 15px;
    min-width: fit-content;
  }
}
</style>
