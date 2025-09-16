import { createRouter, createWebHistory } from 'vue-router';

import Home from '../components/Home.vue';
import Register from '../components/Register.vue';
import UserSearch from '../components/UserSearch.vue';
import Posts from '../components/Posts.vue';
import NotFound from '../components/NotFound.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/register', name: 'Register', component: Register },
    { path: '/user-search', name: 'UserSearch', component: UserSearch },
    { path: '/posts', name: 'Posts', component: Posts },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
];

export default createRouter({
    history: createWebHistory(),
    routes
});