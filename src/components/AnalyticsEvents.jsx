import { useEffect } from 'react';
import { GOALS, trackGoal } from '../utils/analytics';

const CTA_SELECTOR = '[data-track="cta"], a[href="#contact"]';

// Клики по кнопкам «Обсудить задачу», «Свяжитесь с нами» и кликабельным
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

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}

export default AnalyticsEvents;
