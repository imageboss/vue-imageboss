import { defineComponent, h } from 'vue';
import { ensureImageBossClient } from '../client';

export const IbPicture = defineComponent({
  name: 'IbPicture',
  setup(_, { slots }) {
    ensureImageBossClient();
    const defaultSlots = slots?.default?.();
    return () => h('picture', defaultSlots);
  },
});
