import { defineComponent, h, type PropType } from 'vue';
import { ensureImageBossClient } from '../client';
import type { IImageBossParams } from '../types';

const defaultAttributeMap = {
  src: 'src',
  srcset: 'srcset',
};

export const IbImg = defineComponent({
  name: 'IbImg',
  props: {
    src: {
      type: String,
      required: true,
    },
    fixed: { type: Boolean, default: false },
    imgParams: {
      type: Object as PropType<IImageBossParams>,
      default: undefined,
    },
    width: { type: [String, Number] as PropType<string | number>, default: undefined },
    height: { type: [String, Number] as PropType<string | number>, default: undefined },
    attributeConfig: {
      type: Object as PropType<Record<string, string>>,
      default: undefined,
    },
    sizes: { type: String, default: undefined },
    disableVariableQuality: { type: Boolean, default: false },
  },
  setup(props, { attrs }) {
    const client = ensureImageBossClient();
    const imgParamsFromAttributes: IImageBossParams = {};
    if (props.fixed) {
      const w = props.width != null ? Number(props.width) : undefined;
      const h = props.height != null ? Number(props.height) : undefined;
      if (w != null) imgParamsFromAttributes.width = w;
      if (h != null) imgParamsFromAttributes.height = h;
      if (w != null && h != null) imgParamsFromAttributes.operation = 'cover';
    }
    const mergedParams: IImageBossParams = {
      operation: 'width',
      ...imgParamsFromAttributes,
      ...props.imgParams,
    };
    const { src, srcset } = client.buildUrlObject(props.src, mergedParams, {
      disableVariableQuality: Boolean(props.disableVariableQuality),
    });
    const attributeConfig = {
      ...defaultAttributeMap,
      ...props.attributeConfig,
    };
    return () =>
      h('img', {
        [attributeConfig.src]: src,
        [attributeConfig.srcset]: srcset,
        width: props.width,
        height: props.height,
        sizes: props.sizes,
        'data-testid': attrs['data-testid'] ?? undefined,
      });
  },
});
