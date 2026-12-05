import { useSeoMeta, useHead } from '@unhead/vue';
import { OG_IMAGE, PAGE_SEO, SITE_NAME, SITE_URL, type PageSeoKey } from '@/@const/seo';

export function usePageSeo(key: PageSeoKey) {
   const { path, title, description } = PAGE_SEO[key];
   const fullTitle = `${title} | ${SITE_NAME}`;
   const url = SITE_URL + (path === '/' ? '/' : path);

   useHead({ link: [{ rel: 'canonical', href: url }] });
   useSeoMeta({
      title: fullTitle,
      description,
      ogTitle: fullTitle,
      ogDescription: description,
      ogUrl: url,
      ogType: 'website',
      ogLocale: 'th_TH',
      ogSiteName: SITE_NAME,
      ogImage: OG_IMAGE.url,
      ogImageWidth: OG_IMAGE.width,
      ogImageHeight: OG_IMAGE.height,
      ogImageAlt: OG_IMAGE.alt,
      twitterCard: 'summary_large_image',
      twitterImage: OG_IMAGE.url,
      twitterImageAlt: OG_IMAGE.alt,
   });
}
