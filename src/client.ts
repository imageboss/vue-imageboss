import type {
  IImageBossParams,
  IImageBossClientOptions,
  IImageBossVueClient,
  IBuildUrlObjectOptions,
  IBuildUrlObjectResult,
} from './types';
import { buildImageBossUrl, buildImageBossSrcSet } from './url-builder';

class ImageBossVueClient implements IImageBossVueClient {
  private readonly options: IImageBossClientOptions;

  constructor(options: IImageBossClientOptions) {
    if (!options.source) {
      throw new Error('[@imageboss/vue] "source" is required when initializing the plugin.');
    }
    this.options = { ...options };
  }

  private mergeParams(params?: IImageBossParams): IImageBossParams & { source: string } {
    return {
      ...this.options.defaultParams,
      ...params,
      source: params?.source ?? this.options.source,
    };
  }

  buildUrl(path: string, params?: IImageBossParams): string {
    const merged = this.mergeParams(params);
    return buildImageBossUrl(path, merged);
  }

  buildUrlObject(
    path: string,
    params?: IImageBossParams,
    options: IBuildUrlObjectOptions = {}
  ): IBuildUrlObjectResult {
    const merged = this.mergeParams(params);
    const src = this.buildUrl(path, params);
    const srcset = buildImageBossSrcSet(path, merged, options);
    return { src, srcset };
  }

  buildSrcSet(
    path: string,
    params?: IImageBossParams,
    options?: IBuildUrlObjectOptions
  ): string {
    const merged = this.mergeParams(params);
    return buildImageBossSrcSet(path, merged, options ?? {});
  }
}

export function buildImageBossClient(options: IImageBossClientOptions): IImageBossVueClient {
  return new ImageBossVueClient(options);
}

let clientSingleton: IImageBossVueClient | undefined;

export function initImageBossVue(options: IImageBossClientOptions): void {
  clientSingleton = new ImageBossVueClient(options);
}

export function ensureImageBossClient(): IImageBossVueClient {
  if (clientSingleton == null) {
    throw new Error(
      '[@imageboss/vue] app.use(ImageBossVue, { source: "..." }) must be called before using components or buildUrl/buildSrcSet. Do this in main.ts/main.js.'
    );
  }
  return clientSingleton;
}

export function buildUrlObject(
  path: string,
  params?: IImageBossParams,
  options?: IBuildUrlObjectOptions
): IBuildUrlObjectResult {
  return ensureImageBossClient().buildUrlObject(path, params, options);
}

export function buildUrl(path: string, params?: IImageBossParams): string {
  return ensureImageBossClient().buildUrl(path, params);
}

export function buildSrcSet(
  path: string,
  params?: IImageBossParams,
  options?: IBuildUrlObjectOptions
): string {
  return ensureImageBossClient().buildSrcSet(path, params, options);
}

export type { IImageBossVueClient };
