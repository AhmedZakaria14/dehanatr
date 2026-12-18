import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.paintriyadh.com/painting-cost-riyadh' },
    { url: 'https://www.paintriyadh.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.paintriyadh.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.paintriyadh.com/services', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.paintriyadh.com/services/painting', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.paintriyadh.com/services/gypsum', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.paintriyadh.com/services/epoxy', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.paintriyadh.com/services/renovation', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.paintriyadh.com/services/wallpaper', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/services/shelters', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/services/tiles', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/portfolio', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://www.paintriyadh.com/blog/limatha-yatashakkaq-aldahan', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog/joton-5000-vs-2000', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog/warraq-jidran-almatabikh', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog/limatha-tatahallak-almuthalah', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog/altarmim-am-aldahan-aljadid', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/blog/afdal-dahanat-lilmanatiq-alharrah', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.paintriyadh.com/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ];
}
