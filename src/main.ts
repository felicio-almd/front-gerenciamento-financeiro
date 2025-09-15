/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import vue3GoogleLogin from 'vue3-google-login'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const app = createApp(App)


registerPlugins(app)

app.use(pinia)

app.use(vue3GoogleLogin, {
    clientId: import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID
})

app.mount('#app')
