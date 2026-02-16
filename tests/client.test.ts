import { describe, it, expect, beforeEach } from 'vitest';
import {
  buildImageBossClient,
  initImageBossVue,
  ensureImageBossClient,
  buildUrl,
  buildUrlObject,
  buildSrcSet,
} from '../src/client';

describe('ImageBossVueClient', () => {
  const options = { source: 'test-source' };

  describe('buildImageBossClient', () => {
    it('creates client with source', () => {
      const client = buildImageBossClient(options);
      expect(client.buildUrl('/x.jpg')).toContain('test-source');
    });

    it('throws when source is missing', () => {
      expect(() => buildImageBossClient({} as { source: string })).toThrow(
        /source.*required/
      );
    });

    it('merges defaultParams', () => {
      const client = buildImageBossClient({
        source: 's1',
        defaultParams: { operation: 'width', width: 300 },
      });
      const url = client.buildUrl('/img.jpg');
      expect(url).toContain('/width/300/');
    });
  });

  describe('singleton', () => {
    beforeEach(() => {
      initImageBossVue(options);
    });

    it('ensureImageBossClient returns initialized client', () => {
      const client = ensureImageBossClient();
      expect(client.buildUrl('/a.jpg')).toContain('test-source');
    });

    it('buildUrl uses singleton', () => {
      const url = buildUrl('/path/img.jpg', { operation: 'width', width: 100 });
      expect(url).toContain('https://img.imageboss.me/test-source/width/100/');
      expect(url).toContain('path/img.jpg');
    });

    it('buildUrlObject returns src and srcset', () => {
      const { src, srcset } = buildUrlObject('/img.jpg', {
        operation: 'width',
        width: 200,
      }, { widths: [200] });
      expect(src).toContain('/width/200/');
      expect(srcset).toContain('200w');
    });

    it('buildSrcSet uses singleton', () => {
      const srcset = buildSrcSet('/img.jpg', { operation: 'width' }, { widths: [100, 200] });
      expect(srcset).toContain('100w');
      expect(srcset).toContain('200w');
    });
  });

});
