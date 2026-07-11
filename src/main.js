import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { fadeUp } from './directives/fadeUp'
import { countUp } from './directives/countUp'
import './assets/css/style.css'

const app = createApp(App)

app.use(router)
app.directive('fade-up', fadeUp)
app.directive('count-up', countUp)

app.mount('#app')

// Page load animation flag (parity with original main.js)
document.body.classList.add('loaded')
