import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import '@/assets/main.css'
import { VueDatePicker } from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'
import router from './router'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const app = createApp(App)

app.component('VueDatePicker', VueDatePicker); //global component

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia) //global store
app.use(router) //routing

// Apply persisted theme before mounting so there's no flash
import { useThemeStore } from '@/stores/themeStore'
const themeStore = useThemeStore()
document.documentElement.classList.toggle('dark', themeStore.currentMode === 'dark')

app.mount('#app')