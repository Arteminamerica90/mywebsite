import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import { SITE_URL, redirectPaths, getMeta } from '../data/seo';
import { cases, games } from '../data/content';
import { caseFaq, casePublished, CONTENT_UPDATED } from '../data/cases-schema';

const SITE_NAME = 'adcparium';
const DEFAULT_IMAGE = '/favicon.svg';
const DEFAULT_IMAGE_ALT = 'adcparium — агентство роста цифровых продуктов';

// Фактические размеры исходников из public/. Нужны для og:image:width/height:
// если указать их неверно, соцсеть может обрезать превью.
const IMAGE_DIMS = {
    '/favicon.svg': [48, 46],
    '/hfwl-dark.png': [328, 247],
    '/fiton-dark.png': [368, 79],
    '/betterme-light.png': [420, 140],
    '/fitness30-light.png': [453, 166],
    '/joom-light.png': [409, 115],
    '/calm.png': [512, 512],
    '/delivery.jpg': [512, 512],
    '/hustle-castle.jpg': [400, 400],
    '/tacticool.jpg': [512, 512],
    '/war-robots.jpg': [225, 225],
    '/space-arena.jpg': [246, 185],
    '/cases/iq-option.png': [225, 225],
    '/cases/twinby.png': [320, 320],
    '/cases/flo.png': [447, 447],
    '/cases/evil-clicker.png': [225, 225],
    '/cases/age-of-magic.png': [480, 340],
    '/cases/shadow-fight-3.png': [395, 187],
    '/cases/radish.png': [225, 225],
    '/cases/avito-light.png': [720, 288],
    '/cases/duolingo-light.png': [720, 288],
    '/cases/tbank-light.png': [720, 288],
    '/cases/pokerstars-light.png': [720, 288],
    '/cases/winline-light.png': [720, 288],
    '/cases/revolut-light.png': [720, 288],
    '/cases/skyeng-light.png': [720, 288],
};

const allCards = [...cases, ...games];
const cardById = Object.fromEntries(allCards.map((item) => [item.id, item]));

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

function removeMeta(selector) {
    document.querySelector(selector)?.remove();
}

function setJsonLd(id, data) {
    let script = document.getElementById(id);
    if (!data) {
        script?.remove();
        return;
    }
    if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
}

export default function Seo() {
    const { pathname } = useLocation();

    useEffect(() => {
        const { title, description, isKnown, isAbPage } = getMeta(pathname);
        const fullTitle = `${title} | ${SITE_NAME}`;
        const pageUrl = isKnown ? `${SITE_URL}${pathname}` : `${SITE_URL}/`;

        const caseId = pathname.match(/^\/cases\/([^/]+)$/)?.[1];
        const caseInfo = caseId ? cardById[decodeURIComponent(caseId)] : null;
        const imagePath = caseInfo?.img || DEFAULT_IMAGE;
        const imageUrl = `${SITE_URL}${imagePath}`;
        const imageAlt = caseInfo ? `${caseInfo.title} — кейс adcparium` : DEFAULT_IMAGE_ALT;
        const dims = IMAGE_DIMS[imagePath];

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
        setMeta('meta[property="og:type"]', caseInfo ? 'article' : 'website');
        setMeta('meta[property="og:locale"]', 'ru_RU');
        setMeta('meta[property="og:site_name"]', SITE_NAME);
        setMeta('meta[property="og:image"]', imageUrl);
        setMeta('meta[property="og:image:alt"]', imageAlt);
        if (dims) {
            setMeta('meta[property="og:image:width"]', String(dims[0]));
            setMeta('meta[property="og:image:height"]', String(dims[1]));
        } else {
            removeMeta('meta[property="og:image:width"]');
            removeMeta('meta[property="og:image:height"]');
        }
        setMeta('meta[name="twitter:card"]', 'summary');
        setMeta('meta[name="twitter:image"]', imageUrl);
        setMeta('meta[name="twitter:image:alt"]', imageAlt);

        // Article для кейсов. datePublished выводим только если дата реально
        // заполнена в src/data/cases-schema.js — иначе не придумываем её.
        if (caseInfo && isKnown) {
            const article = {
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: `${caseInfo.title} — кейс`,
                description,
                image: [imageUrl],
                author: { '@type': 'Organization', name: 'adcparium', url: SITE_URL },
                publisher: { '@type': 'Organization', name: 'adcparium', url: SITE_URL },
                mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${pathname}` },
                inLanguage: 'ru',
                articleSection: caseInfo.category,
                dateModified: CONTENT_UPDATED,
            };
            const published = casePublished[caseInfo.id];
            if (published) article.datePublished = published;
            setJsonLd('case-schema', article);
        } else {
            setJsonLd('case-schema', null);
        }

        // FAQPage — только когда для кейса есть реальные вопросы и ответы.
        const faq = caseId ? caseFaq[decodeURIComponent(caseId)] : null;
        if (faq?.length) {
            setJsonLd('case-faq-schema', {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faq.map((item) => ({
                    '@type': 'Question',
                    name: item.q,
                    acceptedAnswer: { '@type': 'Answer', text: item.a },
                })),
            });
        } else {
            setJsonLd('case-faq-schema', null);
        }

        trackPageView(pathname + window.location.search + window.location.hash, fullTitle);
    }, [pathname]);

    return null;
}
