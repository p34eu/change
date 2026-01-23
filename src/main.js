import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.mount('#app')

// Register service worker from `public/sw.js` when available (relative to subfolder)
if ('serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		navigator.serviceWorker.register('sw.js')
			.then(() => console.log('Service Worker registered'))
			.catch(err => console.warn('Service Worker registration failed:', err))
	})
}
