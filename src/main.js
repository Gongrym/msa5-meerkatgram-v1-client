import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router/router.js'

createApp(App)
.use(createPinia()) // Pinia 등록
.use(router) // vue-router를 사용
.mount('#app')
