const CONSENT_KEY = 'adcparium-personal-data-consent-v1';

export function hasDataConsent() {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'true';
  } catch {
    return false;
  }
}

export function acceptDataConsent() {
  try {
    window.localStorage.setItem(CONSENT_KEY, 'true');
  } catch {
    // Без localStorage согласие действует только в рамках текущей вкладки.
  }
}

export function clearDataConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Ничего делать не нужно, если хранилище недоступно.
  }
}
