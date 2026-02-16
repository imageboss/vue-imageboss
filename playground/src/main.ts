import { createApp } from 'vue';
import App from './App.vue';
import ImageBossVue from '@imageboss/vue';

const app = createApp(App);
app.use(ImageBossVue, {
  source: 'boss-images',
  defaultParams: { options: 'format:auto' },
});
app.mount('#app');
