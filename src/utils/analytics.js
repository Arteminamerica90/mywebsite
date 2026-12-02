// Аналитика включается только после явного согласия посетителя.
// До согласия скрипт Яндекс.Метрики не загружается и не инициализируется.

const COUNTER_ID = 113666055;
const SCRIPT_SRC = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER_ID}`;
const SCRIPT_ATTR = 'data-adcparium-metrika';
const GA_ID = import.meta.env.VITE_GA_ID?.trim();
const GTM_ID = import.meta.env.VITE_GTM_ID?.trim();
const YM_ATTR = SCRIPT_ATTR;

let started = false;
let lastPageViewKey = '';
let lastPageViewAt = 0;

// Имена целей должны совпадать с идентификаторами целей, созданных
// в интерфейсе Яндекс.Метрики для счётчика 113666055.
export const GOALS = {
  CONTACT_SUBMIT: 'CONTACT_SUBMIT',
  CAREER_SUBMIT: 'CAREER_SUBMIT',
  STARTUP_START: 'STARTUP_START',
  CASE_OPEN: 'CASE_OPEN',
};

export function isAnalyticsStarted() {
  return started || Boolean(window.ym);
}

// Событие уходит только после согласия: до этого ym не инициализирован.
export function trackGoal(name, params) {
  if (window.ym) {
    if (params) window.ym(COUNTER_ID, 'reachGoal', name, params);
    else window.ym(COUNTER_ID, 'reachGoal', name);
  }
  if (window.gtag) {
    window.gtag('event', name, params || {});
  }
}

export function trackPageView(url, title) {
  if (!isAnalyticsStarted()) return;
  const pageUrl = url || window.location.pathname + window.location.search + window.location.hash;
  const pageTitle = title || document.title;

  // React StrictMode в dev дважды запускает эффекты. Не отправляем один и тот же
  // просмотр дважды подряд; повторный переход на ту же страницу позже сработает.
  const key = `${pageUrl}|${pageTitle}`;
  const now = Date.now();
  if (key === lastPageViewKey && now - lastPageViewAt < 1000) return;
  lastPageViewKey = key;
  lastPageViewAt = now;

  if (window.ym) {
    window.ym(COUNTER_ID, 'hit', pageUrl, { title: pageTitle });
  }
  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: pageUrl,
      page_title: pageTitle,
      page_location: window.location.href,
    });
  }
  if (window.dataLayer && GTM_ID) {
    window.dataLayer.push({ event: 'page_view', page_path: pageUrl, page_title: pageTitle });
  }
}

function injectScript(src, attr, id) {
  if (document.querySelector(`script[${attr}]`)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  script.setAttribute(attr, 'true');
  if (id) script.id = id;
  document.head.appendChild(script);
}

export function enableAnalytics() {
  if (started) return;
  started = true;

  // Яндекс.Метрика
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = 1 * new Date();
  injectScript(SCRIPT_SRC, YM_ATTR);
  window.ym(COUNTER_ID, 'init', {
    ssr: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false,
    ecommerce: 'dataLayer',
  });

  // Google Analytics 4 — подключается, если задан VITE_GA_ID.
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false });
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`, 'data-adcparium-ga');
  }

  // Google Tag Manager — подключается, если задан VITE_GTM_ID.
  if (GTM_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`, 'data-adcparium-gtm');
  }

  // Первый просмотр страницы после инициализации счётчиков.
  trackPageView();
}

export function disableAnalytics() {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^(ym_|_ym|_ga|_gid|_gat)/.test(name)) return;
    document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
    document.cookie = `${name}=; Path=/; Domain=${window.location.hostname}; Max-Age=0; SameSite=Lax`;
  });

  ['script[data-adcparium-metrika]', 'script[data-adcparium-ga]', 'script[data-adcparium-gtm]'].forEach((sel) => {
    document.querySelector(sel)?.remove();
  });
  delete window.ym;
  delete window.gtag;
  started = false;
}
