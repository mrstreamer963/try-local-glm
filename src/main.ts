import { createApp } from 'vue'
import App from './App.vue'
import './styles/global.css'

// Create and mount the Vue application
const app = createApp(App)

// Mount to the DOM
app.mount('#app')

export default app