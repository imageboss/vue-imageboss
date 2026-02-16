/**
 * ImageBoss URL params - map to path segments.
 * Operations: cdn | width | height | cover | cover:mode (center, smart, face, etc.)
 */
export interface IImageBossParams {
  /** Operation: cdn, width, height, cover, or cover:mode (e.g. cover:center, cover:smart) */
  operation?: 'cdn' | 'width' | 'height' | string;
  width?: number;
  height?: number;
  /** Comma-separated options e.g. 'format:auto,blur:2' */
  options?: string;
  /** Override source per-request */
  source?: string;
}

export interface IImageBossClientOptions {
  /** ImageBoss source name (required) */
  source: string;
  /** Default params for all images */
  defaultParams?: IImageBossParams;
}

export interface IBuildUrlObjectOptions {
  /** Custom widths for srcset (default: generated from tolerance) */
  widths?: number[];
  /** Width tolerance 0.01–0.5 (default: 0.08) - lower = more srcset entries */
  widthTolerance?: number;
  minWidth?: number;
  maxWidth?: number;
  /** For fixed images: don't add variable quality by DPR */
  disableVariableQuality?: boolean;
}

export interface IBuildUrlObjectResult {
  src: string;
  srcset: string;
}

export type IBuildUrlObject = (
  path: string,
  params?: IImageBossParams,
  options?: IBuildUrlObjectOptions
) => IBuildUrlObjectResult;

export type IBuildUrl = (path: string, params?: IImageBossParams) => string;

export type IBuildSrcSet = (
  path: string,
  params?: IImageBossParams,
  options?: IBuildUrlObjectOptions
) => string;

export interface IImageBossVueClient {
  buildUrlObject: IBuildUrlObject;
  buildUrl: IBuildUrl;
  buildSrcSet: IBuildSrcSet;
}

export type IVueUseImageBossOptions = IImageBossClientOptions;
