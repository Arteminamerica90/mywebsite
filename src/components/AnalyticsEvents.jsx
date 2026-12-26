import { useEffect } from 'react';
import { GOALS, trackGoal } from '../utils/analytics';

const CTA_SELECTOR = '[data-track="cta"], a[href="#contact"]';

// Клики по CTA-кнопкам «Обсудить задачу», «Контактам» в футере и кликабельным
// карточкам услуг — первый шаг воронки к заявке. Страница и A/B-вариант
// подставляются в trackGoal автоматически.
function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event) => {
      if (!(event.target instanceof Element)) return;

      const cta = event.target.closest(CTA_SELECTOR);
      if (cta) {
        trackGoal(GOALS.CTA_CLICK, {
          placement: cta.getAttribute('data-placement') || 'contact_anchor',
        });
      }
    };

    // Фаза перехвата: клик должен попасть в аналитику до того, как
    // React Router обновит URL перехода, иначе page будет уже целевой.
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
}

export default AnalyticsEvents;
