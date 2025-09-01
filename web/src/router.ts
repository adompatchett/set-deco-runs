import { createRouter, createWebHistory } from 'vue-router';
import AdminHome from './views/AdminHome.vue';
import DriverHome from './views/DriverHome.vue';
import StopView from './views/StopView.vue';


export default createRouter({
history: createWebHistory(),
routes: [
{ path: '/', component: AdminHome },
{ path: '/driver', component: DriverHome },
{ path: '/driver/runs/:id/stop/:index', name: 'stop', component: StopView, props: true }
]
});