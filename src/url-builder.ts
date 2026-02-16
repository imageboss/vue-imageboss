import type { IImageBossParams, IBuildUrlObjectOptions } from './types';

const IMAGEBOSS_BASE = 'https://img.imageboss.me';

/**
 * Normalize image path: ensure single leading slash, no double slashes.
 */
function normalizePath(path: string): string {
  const trimmed = path.trim().replace(/^\/+/, '');
  return trimmed ? `/${trimmed}` : '/';
}

/**
 * Build a single ImageBoss URL from path and params.
 * URL format: https://img.imageboss.me/:source/:operation/:dimensions/:options/path
 */
export function buildImageBossUrl(
  path: string,
  params: IImageBossParams & { source: string }
): string {
  const op = params.operation ?? 'cdn';
  const source = params.source;
  const options = params.options;
  const normalizedPath = normalizePath(path);

  let segments = [IMAGEBOSS_BASE, source, op];

  if (op.startsWith('cover') && params.width != null && params.height != null) {
    segments.push(`${params.width}x${params.height}`);
  } else if (op === 'width' && params.width != null) {
    segments.push(String(params.width));
  } else if (op === 'height' && params.height != null) {
    segments.push(String(params.height));
  }

  if (options) {
    segments.push(options);
  }

  const baseUrl = segments.join('/');
  return `${baseUrl}${normalizedPath}`;
}

/**
 * Default width tolerance (8%)
 */
const DEFAULT_WIDTH_TOLERANCE = 0.08;

/**
 * Generate a list of widths for srcset between min and max with given tolerance.
 * Each width is ~(1 + 2*tolerance) times the previous.
 */
export function generateWidths(
  minWidth: number,
  maxWidth: number,
  widthTolerance: number = DEFAULT_WIDTH_TOLERANCE
): number[] {
  const widths: number[] = [];
  const increment = 1 + 2 * widthTolerance;
  let w = minWidth;
  while (w <= maxWidth) {
    widths.push(Math.round(w));
    w *= increment;
  }
  if (widths[widths.length - 1] !== maxWidth) {
    widths.push(maxWidth);
  }
  return widths;
}

const DEFAULT_MIN_WIDTH = 100;
const DEFAULT_MAX_WIDTH = 8192;

/**
 * Build srcset string (width descriptors) for responsive images.
 * For operation "cover", height is scaled proportionally per width when both width and height are set.
 */
export function buildImageBossSrcSet(
  path: string,
  params: IImageBossParams & { source: string },
  options: IBuildUrlObjectOptions = {}
): string {
  const {
    widths: customWidths,
    widthTolerance = DEFAULT_WIDTH_TOLERANCE,
    minWidth = DEFAULT_MIN_WIDTH,
    maxWidth = DEFAULT_MAX_WIDTH,
  } = options;

  const widths = customWidths ?? generateWidths(minWidth, maxWidth, widthTolerance);
  const operation = params.operation ?? 'width';
  const baseWidth = params.width ?? minWidth;
  const baseHeight = params.height;
  const aspectRatio = baseHeight != null && baseWidth ? baseHeight / baseWidth : null;

  const entries = widths.map((w) => {
    const p: IImageBossParams & { source: string } = {
      ...params,
      source: params.source!,
      operation,
      width: w,
      height:
        operation.startsWith('cover') && aspectRatio != null
          ? Math.round(w * aspectRatio)
          : params.height,
    };
    return `${buildImageBossUrl(path, p)} ${w}w`;
  });

  return entries.join(', ');
}
