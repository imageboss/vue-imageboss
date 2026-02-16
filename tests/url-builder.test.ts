import { describe, it, expect } from 'vitest';
import {
  buildImageBossUrl,
  buildImageBossSrcSet,
  generateWidths,
} from '../src/url-builder';

const source = 'mywebsite-images';

describe('buildImageBossUrl', () => {
  it('builds cdn URL (pass-through)', () => {
    const url = buildImageBossUrl('/images/photo.jpg', {
      source,
      operation: 'cdn',
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/cdn/images/photo.jpg'
    );
  });

  it('builds width URL', () => {
    const url = buildImageBossUrl('/images/photo.jpg', {
      source,
      operation: 'width',
      width: 700,
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/width/700/images/photo.jpg'
    );
  });

  it('builds height URL', () => {
    const url = buildImageBossUrl('/images/photo.jpg', {
      source,
      operation: 'height',
      height: 400,
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/height/400/images/photo.jpg'
    );
  });

  it('builds cover URL with dimensions', () => {
    const url = buildImageBossUrl('/images/photo.jpg', {
      source,
      operation: 'cover',
      width: 500,
      height: 300,
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/cover/500x300/images/photo.jpg'
    );
  });

  it('builds cover:center URL', () => {
    const url = buildImageBossUrl('/examples/02.jpg', {
      source,
      operation: 'cover:center',
      width: 320,
      height: 320,
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/cover:center/320x320/examples/02.jpg'
    );
  });

  it('appends options segment', () => {
    const url = buildImageBossUrl('/images/photo.jpg', {
      source,
      operation: 'width',
      width: 700,
      options: 'format:auto,blur:2',
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/width/700/format:auto,blur:2/images/photo.jpg'
    );
  });

  it('builds URL without extra path segments', () => {
    const url = buildImageBossUrl('/img.jpg', {
      source,
      operation: 'width',
      width: 100,
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/width/100/img.jpg'
    );
  });

  it('normalizes path (leading slash)', () => {
    const url = buildImageBossUrl('images/photo.jpg', {
      source,
      operation: 'cdn',
    });
    expect(url).toBe(
      'https://img.imageboss.me/mywebsite-images/cdn/images/photo.jpg'
    );
  });
});

describe('generateWidths', () => {
  it('generates widths between min and max with tolerance', () => {
    const widths = generateWidths(100, 500, 0.08);
    expect(widths.length).toBeGreaterThan(1);
    expect(widths[0]).toBe(100);
    expect(widths[widths.length - 1]).toBe(500);
  });

  it('respects custom min and max', () => {
    const widths = generateWidths(200, 800, 0.1);
    expect(widths[0]).toBe(200);
    expect(widths[widths.length - 1]).toBe(800);
  });
});

describe('buildImageBossSrcSet', () => {
  it('returns width-based srcset for width operation', () => {
    const srcset = buildImageBossSrcSet(
      '/images/photo.jpg',
      { source, operation: 'width' },
      { widths: [100, 200, 400] }
    );
    expect(srcset).toContain('100w');
    expect(srcset).toContain('200w');
    expect(srcset).toContain('400w');
    expect(srcset).toContain('https://img.imageboss.me/mywebsite-images/width/100/images/photo.jpg 100w');
  });

  it('uses default widths when not provided', () => {
    const srcset = buildImageBossSrcSet(
      '/img.jpg',
      { source, operation: 'width' },
      { minWidth: 100, maxWidth: 500 }
    );
    expect(srcset).toContain('100w');
    expect(srcset).toContain('500w');
  });

  it('generates cover srcset with proportional heights', () => {
    const srcset = buildImageBossSrcSet(
      '/img.jpg',
      { source, operation: 'cover', width: 320, height: 240 },
      { widths: [320, 640] }
    );
    expect(srcset).toContain('/cover/320x240/');
    expect(srcset).toContain('/cover/640x480/'); // 640 * (240/320)
  });
});
