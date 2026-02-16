import { describe, it, expect } from 'vitest';
import { createApp } from 'vue';
import ImageBossVue, { buildUrl, buildUrlObject } from '../src/index';

const defaultSource = 'test-source';

describe('Plugin integration', () => {
  it('registers plugin and exposes URL helpers after app.use()', () => {
    const app = createApp({ template: '<div>test</div>' });
    app.use(ImageBossVue, { source: defaultSource });
    const el = document.createElement('div');
    document.body.appendChild(el);
    app.mount(el);

    const url = buildUrl('/images/photo.jpg', { operation: 'width', width: 400 });
    expect(url).toContain('img.imageboss.me');
    expect(url).toContain(defaultSource);
    expect(url).toContain('/width/400/');

    const { src, srcset } = buildUrlObject('/img.jpg', { operation: 'cover', width: 100, height: 100 });
    expect(src).toContain('/cover/100x100/');
    expect(srcset).toContain('100w');

    app.unmount();
    document.body.removeChild(el);
  });

  it('install does not throw and allows component registration', () => {
    const app = createApp({ template: '<div>app</div>' });
    expect(() => app.use(ImageBossVue, { source: defaultSource })).not.toThrow();
  });
});
