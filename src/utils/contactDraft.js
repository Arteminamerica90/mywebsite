// Черновик сообщения для формы заявки: чат передаёт текст в ContactForm
// на текущей странице или через sessionStorage после перехода к форме.
const STORAGE_KEY = 'adcparium-contact-draft-v1';
const EVENT_NAME = 'adcparium-contact-draft';

export function requestContactDraft(message, focus = 'name') {
  const text = String(message || '').slice(0, 4000);
  if (!text.trim()) return;
  const draft = { message: text, focus };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Если sessionStorage недоступен, черновик передаётся событием.
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: draft }));
}

export function consumeContactDraft() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(STORAGE_KEY);
    const draft = JSON.parse(raw);
    if (!draft?.message) return null;
    return {
      message: String(draft.message),
      focus: draft.focus === 'message' ? 'message' : 'name',
    };
  } catch {
    return null;
  }
}

export function subscribeContactDraft(handler) {
  const listener = (event) => {
    const stored = consumeContactDraft();
    const detail = event.detail;
    const draft = stored || (detail?.message
      ? { message: String(detail.message), focus: detail.focus === 'message' ? 'message' : 'name' }
      : null);
    if (draft?.message) handler(draft);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
