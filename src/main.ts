import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import "./assets/css/font-awesome.min.css"
import "./assets/css/aos.css"
import "./assets/css/tooplate-gymso-style.css"
import '@fortawesome/fontawesome-free/css/all.css' 
import router from './router'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
