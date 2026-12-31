import { createApp, createSSRApp } from 'vue'
import './styles/index.css'
import App from './App.vue'

// The production build prerenders the page (scripts/prerender.mjs), so the client hydrates it; `npm run dev` mounts fresh.
const container = document.getElementById('app')
const app = container?.hasChildNodes() ? createSSRApp(App) : createApp(App)
app.mount('#app')
