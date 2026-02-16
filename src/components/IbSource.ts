import { defineComponent, h, type PropType } from 'vue';
import { ensureImageBossClient } from '../client';
import type { IImageBossParams } from '../types';

const defaultAttributeMap = {
  src: 'src',
  srcset: 'srcset',
};

export const IbSource = defineComponent({
  name: 'IbSource',
  props: {
    src: {
      type: String,
      required: true,
    },
    imgParams: {
      type: Object as PropType<IImageBossParams>,
      default: undefined,
    },
    attributeConfig: {
      type: Object as PropType<Record<string, string>>,
      default: undefined,
    },
    /** Media query for <picture> (e.g. "(min-width: 800px)") */
    media: { type: String, default: undefined },
  },
  setup(props) {
    const client = ensureImageBossClient();
    const mergedParams: IImageBossParams = {
      operation: 'width',
      ...props.imgParams,
    };
    const { srcset } = client.buildUrlObject(props.src, mergedParams);
    const attributeConfig = {
      ...defaultAttributeMap,
      ...props.attributeConfig,
    };
    return () =>
      h('source', {
        [attributeConfig.srcset]: srcset,
        media: props.media,
      });
  },
});
