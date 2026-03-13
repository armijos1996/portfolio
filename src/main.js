import { createApp } from 'vue'
import App from './App.vue'
import { createI18n } from 'vue-i18n'
import './assets/styles/variables.css'
import './assets/styles/base.css'

const i18n = createI18n({
  legacy: false,
  locale: 'es',
})

createApp(App).use(i18n).mount('#app')