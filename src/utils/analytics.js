// Аналитика включается только после явного согласия посетителя.
// До согласия скрипт Яндекс.Метрики не загружается и не инициализируется.

const COUNTER_ID = 113666055;
const SCRIPT_SRC = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER_ID}`;
const SCRIPT_ATTR = 'data-adcparium-metrika';

let started = false;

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
  if (!isAnalyticsStarted()) return;
  if (params) window.ym(COUNTER_ID, 'reachGoal', name, params);
  else window.ym(COUNTER_ID, 'reachGoal', name);
}

export function enableAnalytics() {
  if (started) return;
  started = true;

  // Стандартная очередь вызовов ym: создаём её только после согласия.
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = 1 * new Date();

  if (!document.querySelector(`script[${SCRIPT_ATTR}]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = SCRIPT_SRC;
    script.setAttribute(SCRIPT_ATTR, 'true');
    document.head.appendChild(script);
  }

  window.ym(COUNTER_ID, 'init', {
    ssr: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    // Запись сессий (Вебвизор) не используется: для неё нужно отдельное согласие.
    webvisor: false,
    ecommerce: 'dataLayer'
  });
}

export function disableAnalytics() {
  // Удаляем доступные нам cookie счётчика на этом домене.
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^(ym_|_ym)/.test(name)) return;
    document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
    document.cookie = `${name}=; Path=/; Domain=${window.location.hostname}; Max-Age=0; SameSite=Lax`;
  });

  document.querySelector(`script[${SCRIPT_ATTR}]`)?.remove();
  delete window.ym;
  started = false;
}
