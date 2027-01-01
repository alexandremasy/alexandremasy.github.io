import { createApp } from 'vue'
import App from './App.vue'
import './styles/index.scss'
import router from './pages/routes'
import Icon from './components/media/icon.vue'

const app = createApp(App);
app.use(router);
app.component('icon', Icon);

// Wait for the first page, so the dark footer never shows alone at the top while it loads.
router.isReady().then(() => app.mount('#app'));
