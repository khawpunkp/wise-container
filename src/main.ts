import './assets/main.css';

import { ViteSSG } from 'vite-ssg';
import { routes } from 'vue-router/auto-routes';

import App from './App.vue';
import { scrollBehavior } from './router';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

const notFoundRedirect = { path: '/:pathMatch(.*)*', redirect: '/' };

export const createApp = ViteSSG(
   App,
   { routes: [...routes, notFoundRedirect], scrollBehavior },
   ({ app }) => {
      app.use(PrimeVue, {
         theme: {
            preset: Aura,
         },
      });
   },
);
