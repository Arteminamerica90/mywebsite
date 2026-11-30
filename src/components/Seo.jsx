import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pages = {
  '/': ['Обо мне', 'Артём Меньшиков — рост цифровых продуктов: стратегия, user acquisition, аналитика и креативы.'],
  '/work': ['Кейсы и экспертиза', 'Практическая работа с ростом цифровых продуктов: аудит, аналитика, user acquisition и SEO.'],
  '/about': ['Обо мне', 'Артём Меньшиков — рост цифровых продуктов: стратегия, user acquisition, аналитика и креативы.'],
  '/course': ['Курс для маркетологов', 'Информация о программе курса. Условия участия предоставляются до оплаты.'],
  '/privacy': ['Политика конфиденциальности', 'Как adcparium обрабатывает персональные данные посетителей сайта.'],
  '/terms': ['Условия использования', 'Условия использования сайта adcparium.'],
  '/cookies': ['Файлы cookie и localStorage', 'Информация о технологиях хранения данных на сайте adcparium.'],
  '/requisites': ['Реквизиты', 'ИП Меньшиков Артём Геннадьевич: ИНН, ОГРНИП и контакты для связи.'],
};

const SITE_URL = 'https://adcarium.com';
// Эти адреса перенаправляют на другие страницы — им не нужен собственный canonical.
const redirectPaths = new Set(['/login', '/admin', '/course', '/course/login', '/course/dashboard']);

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pages[pathname] || ['adcparium — рост цифровых продуктов', 'Консалтинг и практическая работа с цифровыми продуктами.'];
    document.title = `${title} | adcparium`;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute('content', description);
    document.documentElement.lang = 'ru';

    // /about — дубль главной, поэтому canonical ведёт на /.
    let canonical = document.querySelector('link[rel="canonical"]');
    if (redirectPaths.has(pathname)) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${SITE_URL}${pathname === '/about' ? '/' : pathname}`;
    }
  }, [pathname]);
  return null;
}
