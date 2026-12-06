import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import { SITE_URL, redirectPaths, getMeta } from '../data/seo';

const SITE_NAME = 'adcparium';
const OG_IMAGE = `${SITE_URL}/artem-menshikov.jpg`;
const OG_IMAGE_ALT = 'Артём Меньшиков — adcparium';

function setMeta(selector, value) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    const property = selector.match(/property="([^"]+)"/)?.[1];
    const name = selector.match(/name="([^"]+)"/)?.[1];
    if (property) tag.setAttribute('property', property);
    if (name) tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, isKnown, isAbPage } = getMeta(pathname);
    const fullTitle = `${title} | ${SITE_NAME}`;
    const pageUrl = isKnown ? `${SITE_URL}${pathname}` : `${SITE_URL}/`;

    document.title = fullTitle;
    document.documentElement.lang = 'ru';

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute('content', description);

    // A/B-страницы и 404 не должны попадать в выдачу.
    // Для 404 используем follow: ссылки на полезные разделы остаются доступными.
    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.name = 'robots';
      document.head.appendChild(robotsTag);
    }
    robotsTag.content = isAbPage
      ? 'noindex, nofollow'
      : isKnown
        ? 'index,follow,max-image-preview:large'
        : 'noindex, follow';

    // /about и служебные адреса перенаправляют — собственного canonical у них нет.
    // Для 404 canonical тоже не нужен: страница не индексируется и не является копией главной.
    let canonical = document.querySelector('link[rel="canonical"]');
    if (redirectPaths.has(pathname) || !isKnown) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      // Каноническая страница для A/B-тестов — обычная главная, без редиректа.
      canonical.href = isAbPage ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
    }

    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[property="og:type"]', pathname.startsWith('/cases/') ? 'article' : 'website');
    setMeta('meta[property="og:locale"]', 'ru_RU');
    setMeta('meta[property="og:site_name"]', SITE_NAME);
    setMeta('meta[property="og:image"]', OG_IMAGE);
    setMeta('meta[property="og:image:width"]', '400');
    setMeta('meta[property="og:image:height"]', '400');
    setMeta('meta[property="og:image:alt"]', OG_IMAGE_ALT);
    setMeta('meta[name="twitter:card"]', 'summary');
    setMeta('meta[name="twitter:image"]', OG_IMAGE);
    setMeta('meta[name="twitter:image:alt"]', OG_IMAGE_ALT);

    trackPageView(pathname + window.location.search + window.location.hash, fullTitle);
  }, [pathname]);

  return null;
}
