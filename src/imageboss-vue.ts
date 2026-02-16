import type { App } from 'vue';
import type { IVueUseImageBossOptions } from './types';
import { initImageBossVue } from './client';
import { IbImg, IbPicture, IbSource } from './components';

export function install(app: App, options: IVueUseImageBossOptions): void {
  if ((install as unknown as { installed?: boolean }).installed) return;
  (install as unknown as { installed?: boolean }).installed = true;
  initImageBossVue(options);
  app.component('IbImg', IbImg);
  app.component('ib-img', IbImg);
  app.component('IbPicture', IbPicture);
  app.component('ib-picture', IbPicture);
  app.component('IbSource', IbSource);
  app.component('ib-source', IbSource);
}
(install as unknown as { installed?: boolean }).installed = false;

const plugin = { install };

export default plugin;

export {
  buildImageBossClient,
  initImageBossVue,
  ensureImageBossClient,
  buildUrlObject,
  buildUrl,
  buildSrcSet,
} from './client';
export { IbImg, IbPicture, IbSource } from './components';
export type { IVueUseImageBossOptions };
export type { IImageBossVueClient } from './client';
export type { IImageBossParams, IBuildUrlObjectOptions, IBuildUrlObjectResult } from './types';
