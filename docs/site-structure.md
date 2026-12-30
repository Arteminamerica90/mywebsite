# Структура сайта adcparium

Канонический домен: `https://adcparium.com`. В sitemap попадают только индексируемые страницы — 85 URL.

```mermaid
flowchart TD
    Home["/ — Главная<br/>Артём Меньшиков"] --> Work["/cases — Кейсы"]
    Work --> Case["/cases/:id — 25 кейсов"]
    Home --> Services["Услуги"]
    Services --> Audit["/services/audit — Аудит"]
    Services --> Dev["/services/dev — Разработка"]
    Services --> Analysis["/services/analysis — Конкурентный анализ"]
    Services --> AppStore["/services/appstore — Публикация"]
    Services --> AppSales["/services/app-sales — Продажи через приложение"]
    Services --> WebSales["/services/web-sales — Продажи через сайт"]
    Services --> HR["/services/hr — HR / таланты"]
    Home --> Career["/career — Карьера"]
    Home --> Startups["/startups — Стартапы"]
    Home --> Legal["Юридические страницы"]
    Legal --> Privacy["/privacy"]
    Legal --> Terms["/terms"]
    Legal --> Cookies["/cookies"]
    Legal --> Requisites["/requisites"]

    About["/about"] -. 301/redirect .-> Home
    WorkOld["/work"] -. 301 .-> Work
    Login["/login, /admin, /course/*"] -. redirect .-> Home
    AB["/ab, /ab/1…20"] -. noindex, nofollow .-> Home
    E404["404 / неизвестный URL"] -. noindex, follow .-> Home
```

## Уровни

| Уровень | Страницы | Индексация | Sitemap |
|---|---|---|---|
| 1 | `/` | index, follow | да |
| 2 | `/cases`, `/services/*`, `/career`, `/startups` | index, follow | да |
| 3 | `/cases/:id` | index, follow | да |
| 4 | `/privacy`, `/terms`, `/cookies`, `/requisites` | index, follow | да |
| — | `/about`, `/work`, `/login`, `/admin`, `/course/*` | redirect | нет |
| — | `/ab`, `/ab/1…20` | noindex, nofollow | нет |
| — | 404 / неизвестный URL | noindex, follow | нет |

## Внутренние ссылки

- Хедер: главная, «Услуги» (dropdown), «Кейсы», «Карьера», «Обо мне».
- Футер: услуги, кейсы, юридические документы, контакты и реквизиты.
- Хлебные крошки: `Главная → раздел → страница`, с `BreadcrumbList` JSON-LD.
- Кейсы связаны с услугами через блок `RelatedCases`.
- A/B-страницы не ссылаются из основного меню и не попадают в sitemap.
- На всех страницах подключён встроенный чат связи (телефон, почта, Zoom / Google Meet через форму заявки, сообщение). Это собственный компонент без сторонних виджетов; клики по действиям, ведущим к форме, дают `CTA_CLICK` с `placement` `chat-video` / `chat-message`.

## Правила для новых страниц

1. Один URL — одна индексируемая страница, без дублей.
2. Уникальные `title` (до 60 символов с суффиксом) и `description` (110–165 символов).
3. Один `h1`, далее `h2/h3` без пропуска уровней.
4. Canonical на саму страницу; для редиректов canonical не выводится.
5. Страница попадает в sitemap только если она indexable и не является тестом/редиректом.
6. Для служебных страниц — `noindex`, для 404 — `noindex, follow`.
