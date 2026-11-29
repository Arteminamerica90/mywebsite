import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { enableAnalytics, disableAnalytics, isAnalyticsStarted } from '../utils/analytics';

const STORAGE_KEY = 'adcparium-cookie-consent';
const CONSENT_VERSION = 1;

function readConsent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== CONSENT_VERSION || typeof parsed.analytics !== 'boolean') return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveConsent(analytics, source) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: CONSENT_VERSION,
      analytics,
      source,
      updatedAt: new Date().toISOString()
    }));
  } catch {
    // Если localStorage недоступен, согласие действует только до перезагрузки.
  }
}

function hasOptOutSignal() {
  return navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' ||
    window.doNotTrack === '1';
}

function CookieConsent() {
  // Начальное состояние читается сразу из хранилища, чтобы эффект
  // занимался только внешними побочными действиями (загрузкой скрипта).
  const [visible, setVisible] = useState(() => !readConsent() && !hasOptOutSignal());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(() => readConsent()?.analytics === true);
  const analyticsWasOn = useRef(analytics);
  const titleRef = useRef(null);

  useEffect(() => {
    const stored = readConsent();
    if (!stored && hasOptOutSignal()) {
      // GPC / Do Not Track: аналитика не включается без явного opt-in.
      saveConsent(false, 'gpc');
    }
    if (stored?.analytics) {
      enableAnalytics();
      analyticsWasOn.current = true;
    }

    const openSettings = () => setSettingsOpen(true);
    window.addEventListener('open-cookie-settings', openSettings);
    return () => window.removeEventListener('open-cookie-settings', openSettings);
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;
    titleRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settingsOpen]);

  const applyChoice = (nextAnalytics, source) => {
    saveConsent(nextAnalytics, source);
    setAnalytics(nextAnalytics);

    if (nextAnalytics) {
      enableAnalytics();
      analyticsWasOn.current = true;
    } else if (analyticsWasOn.current || isAnalyticsStarted()) {
      disableAnalytics();
      // Если счётчик уже был загружен, перезагрузка гарантирует,
      // что после отзыва согласия он больше не отправит событий.
      window.location.reload();
      return;
    }

    setVisible(false);
    setSettingsOpen(false);
  };

  return (
    <>
      {visible && !settingsOpen && (
        <div className="cookie-consent" role="region" aria-label="Согласие на использование cookie">
          <div className="cookie-consent-inner">
            <div className="cookie-consent-copy">
              <h2 className="cookie-consent-title">Мы используем cookie</h2>
              <p className="cookie-consent-text">
                Необходимые данные сохраняют ваш выбор и обеспечивают работу сайта. С вашего согласия мы подключаем Яндекс.Метрику — только для статистики посещений, без записи сессий и рекламных файлов. Отказ не влияет на работу сайта. Подробнее — в{' '}
                <Link to="/cookies">политике cookie</Link> и <Link to="/privacy">политике конфиденциальности</Link>.
              </p>
            </div>
            <div className="cookie-consent-actions">
              <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => applyChoice(true, 'accept-all')}>Принять всё</button>
              <button type="button" className="cookie-btn" onClick={() => applyChoice(false, 'reject-all')}>Отклонить</button>
              <button type="button" className="cookie-btn" onClick={() => setSettingsOpen(true)}>Настроить</button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div className="cookie-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setSettingsOpen(false); }}>
          <div className="cookie-dialog" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title">
            <button type="button" className="cookie-dialog-close" aria-label="Закрыть настройки" onClick={() => setSettingsOpen(false)}>×</button>
            <h2 id="cookie-settings-title" tabIndex={-1} ref={titleRef}>Настройки cookie</h2>
            <p className="cookie-consent-text">
              Вы можете изменить выбор в любой момент — ссылка «Настройки cookie» есть внизу каждой страницы. Отказ от аналитики не ограничивает работу сайта.
            </p>

            <div className="cookie-category">
              <div className="cookie-category-head">
                <strong>Необходимые</strong>
                <span className="cookie-always">Всегда включены</span>
              </div>
              <p className="cookie-consent-text">
                Хранят ваш ответ на этом устройстве (localStorage), чтобы не спрашивать согласие при каждом переходе. Не передаются сторонним сервисам.
              </p>
            </div>

            <div className="cookie-category">
              <label className="cookie-checkbox">
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                <span>
                  <strong>Аналитика (Яндекс.Метрика)</strong>
                  <span className="cookie-consent-text">
                    Считает посещения и действия на сайте, помогает понять, какие материалы полезны. Запись сессий и рекламные файлы не используются. Данные обрабатываются Яндексом, подробности — в <Link to="/cookies">политике cookie</Link>.
                  </span>
                </span>
              </label>
            </div>

            <p className="cookie-consent-text">
              Мы не продаём персональные данные и не передаём их для кросс-контекстной рекламы. Сигналы Global Privacy Control и Do Not Track учитываются как отказ от аналитики.
            </p>

            <div className="cookie-dialog-actions">
              <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => applyChoice(true, 'settings')}>Принять всё</button>
              <button type="button" className="cookie-btn" onClick={() => applyChoice(false, 'settings')}>Отклонить всё</button>
              <button type="button" className="cookie-btn" onClick={() => applyChoice(analytics, 'settings')}>Сохранить выбор</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CookieConsent;
