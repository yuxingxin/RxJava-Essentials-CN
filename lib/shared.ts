import { createGetUrl } from 'fumadocs-core/source';

export const appName = "RxJava Essentials 中文版";
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'yuxingxin',
  repo: "RxJava-Essentials-CN",
  branch: 'fumadocs',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
