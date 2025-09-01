import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './styles.css';


createApp(App).use(createPinia()).use(router).mount('#app');


// Register SW (basic)
if ('serviceWorker' in navigator) {
window.addEventListener('load', () => navigator.serviceWorker.register('/src/pwa/service-worker.js'));
}