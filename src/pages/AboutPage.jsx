import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { cases, games } from '../data/content';
import { CaseDetail } from './CasePage';
import { GOALS, trackGoal } from '../utils/analytics';

const achievements = [
    { value: <CountUp end={12500} suffix="+" />, label: 'подписок привлечено', note: 'Home Fitness, iOS / Web2App / Web2Web' },
    { value: <CountUp end={1277000} prefix="$" />, label: 'покупок в кейсе', note: '30-Day Fitness, worldwide кроме Азии' },
    { value: <CountUp end={450000} suffix="+" />, label: 'первых покупок', note: 'Joom, CIS и LatAm' },
    { value: <CountUp end={100} suffix="+" />, label: 'креативов протестировано', note: 'гипотезы до масштабирования' },
];

const directions = [
    {
        title: 'Стратегия роста',
        items: [
            {
                name: 'Консультация',
                price: '3 600 ₽',
                effect: 'Фиксирует узкое место и следующий шаг: меньше разрозненных действий, быстрее находится точка роста в воронке и бюджете.',
                client: 'Прислать текущие метрики, доступы к аналитике и описание задачи; выделить час на созвон и ответить на уточняющие вопросы.'
            },
            {
                name: 'Стратегия роста',
                price: '36 000 ₽',
                effect: 'Связывает цели по выручке с каналами и бюджетом: ресурсы уходят в работающие направления, а не распределяются поровну.',
                client: 'Передать цели, ограничения и историю каналов; согласовать приоритеты и назначить ответственного за решения внутри команды.'
            },
            {
                name: 'Позиционирование',
                price: '100 000 ₽',
                effect: 'Проясняет, почему выбирают продукт: растёт отклик на креативы и конверсия в установку или покупку за счёт понятного обещания.',
                client: 'Описать продукт, аудиторию и конкурентов; передать текущие тексты и креативы, согласовать формулировки.'
            },
            {
                name: 'Как продвигаются конкуренты',
                price: '100 000 ₽',
                effect: 'Анализирует стратегии конкурентов: каналы, креативы, предложения и ценообразование — чтобы выделить продукт на рынке.',
                client: 'Передать список конкурентов и доступ к их данным, если есть.'
            },
            {
                name: 'Выбор каналов сбыта',
                price: '100 000 ₽',
                effect: 'Подбирает каналы под продукт и этап зрелости: меньше потерь на неподходящих площадках, предсказуемее стоимость привлечения.',
                client: 'Показать, где продукт уже продаётся, какие каналы пробовали и с каким результатом; открыть доступы к кабинетам.'
            },
            {
                name: 'Прорабатывание юнит-экономики',
                price: '100 000 ₽',
                effect: 'Показывает, окупается ли привлечение: решения о масштабировании принимаются по марже, а не только по числу установок.',
                client: 'Передать выручку, расходы, retention и данные по когортам; согласовать допущения по марже и горизонту окупаемости.'
            },
            {
                name: 'Определяем, что масштабировать, в каком порядке и с каким бюджетом',
                price: '20 000 ₽',
                effect: 'Отделяет рабочие связки от случайных всплесков: бюджет добавляется туда, где уже подтверждена окупаемость. Выстраивает последовательность тестов и запусков: команда не распыляется и быстрее получает проверяемые результаты. Распределяет бюджет по гипотезам с учётом риска: каналы можно сравнивать и вовремя останавливать неработающее.',
                client: 'Дать историю кампаний и креативов, доступы к кабинетам; зафиксировать лимиты по бюджету. Согласовать доступные ресурсы и сроки; назначить человека для внутренних согласований. Сообщить общий бюджет, правила согласования трат и частоту отчётности; утвердить план до запуска.'
            },
            {
                name: 'Подключение трекинга binom / keitaro',
                price: '15 000 ₽',
                effect: 'Настраивает трекинговая система Binom или Keitaro для учёта кликов, установок и событий в воронке.',
                client: 'Предоставить доступ к аккаунту трекера или помочь с регистрацией; передать данные о кампаниях и целевых событиях.'
            },
        ],
    },
    {
        title: 'User acquisition',
        items: [
            {
                name: 'Базовая настройка аналитики User acquisition — Meta (App Campaign)',
                price: '20 000 ₽',
                effect: 'Базовая настройка кампании под целевое событие. Уровень аналитики: базовый — установки, целевое событие, снижение расхода на нецелевую аудиторию.',
                client: 'Передать доступ к рекламному кабинету, событиям и SDK; согласовать целевую метрику и гео.'
            },
            {
                name: 'Стандартная настройка аналитики User acquisition — Meta (App Campaign)',
                price: '80 000 ₽',
                effect: 'Стандартная настройка. Уровень аналитики: расширенный — несколько рекламных кабинетов, сегменты аудиторий, тесты креативов, отслеживание событий в воронке.',
                client: 'Передать доступы к кабинетам и событиям, предоставить креативы и историю запусков; назначить человека для согласований.'
            },
            {
                name: 'Продвинутая настройка аналитики User acquisition — Meta (App Campaign)',
                price: '200 000 ₽',
                effect: 'Продвинутая настройка. Уровень аналитики: сквозной — полная воронка от показа до покупки, кастомные события, ретаргетинг, lookalike-аудитории, еженедельная оптимизация.',
                client: 'Открыть все доступы, передать креативы и бюджет, обеспечить тестовые установки и проверку сквозной аналитики.'
            },
            {
                name: 'настройка одного платного канала',
                price: '50 000 ₽',
                effect: 'Формирует набор каналов и критерии оценки: быстрее находятся источники с приемлемым CPI и качеством пользователей.',
                client: 'Открыть доступы к кабинетам и бюджету; предоставить историю запусков и текущие креативы.'
            },
            {
                name: 'Настройка мобильной рекламы (iOS, Android)',
                price: '25 000 ₽',
                effect: 'Настраивает трекинг и кампании под каждую платформу: корректнее сравнивать CPI и retention, проще масштабировать.',
                client: 'Передать доступы к кабинетам и системе аналитики приложения; обеспечить тестовые установки для проверки событий.'
            },
            {
                name: 'Настройка с веб-источников',
                price: '35 000 ₽',
                effect: 'Добавляет веб-трафик как управляемый канал: растёт число точек входа и появляется альтернатива мобильным кабинетам.',
                client: 'Передать доступы к сайту или лендингу и аналитике; согласовать события перехода в приложение или покупки.'
            },
            {
                name: 'настройки по воронкам Web2App',
                price: '200 000 ₽',
                effect: 'Соединяет лендинг и приложение в одну воронку: меньше потерь между кликом и установкой, выше конверсия в активацию.',
                client: 'Обеспечить доступ к сайту, диплинкам и приложению; передать текущие тексты и данные по воронке.'
            },
            {
                name: 'настройки по воронкам Web2Web',
                price: '200 000 ₽',
                effect: 'Оптимизирует путь до подписки на сайте: растёт конверсия в чекаут и повторные платежи за счёт убранных преград.',
                client: 'Передать доступы к сайту, платёжному провайдеру и аналитике; согласовать, какие шаги воронки можно менять.'
            },
            {
                name: 'Подключение рекламы',
                price: '36 000 ₽',
                effect: 'Запускает недостающие каналы и доводит настройки до рабочего состояния: продукт перестаёт зависеть от одного источника трафика.',
                client: 'Открыть доступы, передать креативы и бюджет; назначить человека для согласования запусков.'
            },
            {
                name: 'Усиление продаж через приложение',
                price: 'индивидуально',
                effect: 'Работает с событиями и офферами внутри приложения: покупки и удержание растут за счёт понятных точек монетизации.',
                client: 'Передать доступы к приложению и аналитике, текущие офферы; обеспечить возможность тестировать изменения.'
            },
            {
                name: 'Усиление продаж через веб-сайт',
                price: 'индивидуально',
                effect: 'Улучшает путь от лендинга до оплаты: выше конверсия в покупку и повторные продажи при том же объёме трафика.',
                client: 'Передать доступы к сайту и платежам, данные по воронке; согласовать допустимый объём изменений.'
            },
        ],
    },
    {
        title: 'Аналитика',
        items: [
            {
                name: 'Стандартная аналитика',
                price: '25 000 ₽',
                effect: 'Даёт картину по воронке и когортам: видно, где теряются пользователи и какие действия реально влияют на выручку.',
                client: 'Передать доступы к текущим отчётам, описание продукта и вопросы, на которые нужно ответить.'
            },
            {
                name: 'Продвинутая настройка CAPI аналитики',
                price: '80 000 ₽',
                effect: 'Настраивает передачу событий на сервер через CAPI: данные об установках, покупках и действиях пользователей доходят до рекламных кабинетов даже при ограничениях браузеров.',
                client: 'Предоставить доступ к рекламным кабинетам и кабинету трекера; согласовать список событий и их параметры.'
            },
            {
                name: 'Глубокая настройка аналитики CAPI для приложений',
                price: '200 000 ₽',
                effect: 'Полная настройка серверной аналитики: передача всех событий воронки, атрибуция по клиентам, сквозная аналитика от показа до покупки, кастомные события и ретаргетинг.',
                client: 'Открыть все доступы к рекламным кабинетам, трекеру и приложению; обеспечить техническую возможность серверной передачи событий.'
            },
            {
                name: 'Настройка событий в Метрике',
                price: '24 000 ₽',
                effect: 'Фиксирует ключевые действия: отчёты по конверсии становятся корректными, а каналы можно сравнивать по качеству.',
                client: 'Дать доступ к сайту или приложению и Метрике; согласовать список событий и их параметры.'
            },
            {
                name: 'Настройка воронки',
                price: '270 000 ₽',
                effect: 'Показывает потери на каждом шаге: правки направляются туда, где они дают наибольший прирост конверсии.',
                client: 'Описать целевой путь пользователя и передать доступы к аналитике; подтвердить возможность технических правок.'
            },
            {
                name: 'Когортный анализ',
                price: '86 000 ₽',
                effect: 'Разделяет пользователей по времени прихода: видно, какие каналы приводят более ценных клиентов и где падает retention.',
                client: 'Передать исторические данные и доступы к отчётам; уточнить период для сравнения.'
            },
            {
                name: 'A/B-тестирование',
                price: '12 000 ₽',
                effect: 'Проверяет гипотезы на данных вместо мнений: решения по интерфейсу и офферам принимаются по влиянию на конверсию и выручку.',
                client: 'Согласовать гипотезы, объём трафика и критерии победы; не менять условия теста в процессе.'
            },
            {
                name: 'Выстраивание мобильной и веб-атрибуции',
                price: '120 000 ₽',
                effect: 'Соединяет клик, установку и покупку в одну цепочку: бюджет уходит в каналы, которые действительно дают продажи.',
                client: 'Передать доступы к системе атрибуции, рекламным кабинетам и сайту; согласовать модель и окна атрибуции.'
            },
        ],
    },
    {
        title: 'Креативы и эксперименты',
        items: [
            {
                name: 'Видеомонтаж одного видео-креатива на 15 секунд',
                price: '4 800 ₽',
                effect: 'Даёт готовый формат для быстрого теста: больше вариантов за короткое время повышает шанс найти работающую связку.',
                client: 'Передать исходники, брендматериалы и оффер; согласовать финальный вариант перед запуском.'
            },
            {
                name: 'Написание сюжета одного видео-креатива',
                price: '2 400 ₽',
                effect: 'Формулирует идею и зачин: ролик быстрее цепляет аудиторию и точнее ведёт к целевому действию.',
                client: 'Описать продукт, аудиторию и оффер; ответить на уточнения по сцене и тону.'
            },
            {
                name: 'UGC видео креатив (под клиентский отзыв)',
                price: '25 000 ₽',
                effect: 'Использует доверенный отзыв вместо рекламного обещания: выше доверие и отклик на объявление.',
                client: 'Передать отзыв, разрешение на использование и исходное видео; согласовать итоговый монтаж.'
            },
            {
                name: 'Написание сюжета одного видео-креатива (под UGC креатив)',
                price: '2 400 ₽',
                effect: 'Подстраивает сценарий под живой формат: отзыв звучит естественно и лучше удерживает внимание.',
                client: 'Прислать отзыв и ключевые преимущества; подтвердить факты, которые можно сказать в кадре.'
            },
            {
                name: 'Продакшен 1 баннера',
                price: '2 400 ₽',
                effect: 'Даёт визуальный вариант для теста: проще сравнивать формулировки и изображения и находить связку с лучшим откликом.',
                client: 'Передать брендматериалы, оффер и размеры площадок; согласовать текст и финальный файл.'
            },
            {
                name: 'Написание сюжета одного баннера',
                price: '2 400 ₽',
                effect: 'Проясняет главное обещание и призыв к действию: баннер понятнее, а клик становится более осознанным.',
                client: 'Описать продукт, аудиторию и ограничения по формулировкам; ответить на уточнения.'
            },
            {
                name: 'Производство 1 AI модели',
                price: '60 000 ₽',
                effect: 'Создаёт управляемый визуальный образ: новые кадры под разные гипотезы можно получать быстро, без полноценной съёмки.',
                client: 'Передать референсы, брендбук и разрешения на использование материалов; согласовать образ и случаи применения.'
            },
            {
                name: 'Производство 1 кинематографического креатива',
                price: '240 000 ₽',
                effect: 'Даёт качественный ролик для масштабирования рабочих связок: сильная подача повышает вовлечённость и запоминаемость.',
                client: 'Согласовать сценарий, бюджет и сроки; передать референсы и подтвердить права на используемые материалы.'
            },
        ],
    },
    {
        title: 'Публикации и платежи',
        items: [
            {
                name: 'Публикация в App Store',
                price: '24 000 ₽',
                effect: 'Открывает канал iOS-установок: без корректной публикации невозможны платный трафик и рост выручки в сторе.',
                client: 'Передать аккаунт разработчика, билд, метаданные и доступ к App Store Connect; отвечать на вопросы проверки.'
            },
            {
                name: 'Публикация в Android',
                price: '24 000 ₽',
                effect: 'Открывает канал Android-установок и расширяет охват аудитории за счёт второго стора.',
                client: 'Передать аккаунт Google Play, билд, метаданные и доступы; подготовить ответы на вопросы проверки.'
            },
            {
                name: 'Подключение платежных решений',
                price: '48 000 ₽',
                effect: 'Убирает разрыв между желанием купить и оплатой: растёт конверсия в покупку и меньше брошенных чекаутов.',
                client: 'Передать доступы к платёжному провайдеру, реквизиты и данные по возвратам; согласовать методы оплаты и валюты.'
            },
            {
                name: 'ASO-аудит: базовая подготовка семантики',
                price: '10 000 ₽',
                effect: 'Улучшает видимость в поиске сторов: больше органических установок при том же бюджете на рекламу.',
                client: 'Передать доступ к консоли стора, текущие метаданные и список ключевых слов; согласовать язык и гео.'
            },
            {
                name: 'ASO-аудит: комплексный аудит одной платформы с рекомендациями',
                price: 'от 14 990 ₽',
                effect: 'Даёт приоритетный список правок метаданных и креативов: растёт органический трафик и конверсия в установку.',
                client: 'Передать доступы и текущую статистику стора; согласовать, какие изменения внедрить в первую очередь.'
            },
        ],
    },
    {
        title: 'HR / Поиск талантов',
        items: [
            {
                name: 'Конкурентный анализ',
                price: 'индивидуально',
                effect: 'Показывает, какие специалисты и подходы есть у конкурентов: быстрее находится кандидат и снижается риск неверного найма.',
                client: 'Передать описание роли, бюджет и открытые данные конкурентов; согласовать критерии отбора.'
            },
        ],
    },
];


const heroTags = [
    { label: 'Партнёрский маркетинг', top: '6%', left: '0%', d: '0s' },
    { label: 'SMM', top: '26%', right: '6%', d: '-3s' },
    { label: 'SEO', top: '52%', left: '2%', d: '-5s' },
    { label: 'In-app ads', top: '64%', right: '3%', d: '-2s' },
    { label: 'Programmatic ads', bottom: '2%', left: '26%', d: '-7s' },
    { label: 'Цифровой маркетинг', top: '0%', right: '2%', d: '-1s', sm: true },
    { label: 'Медиапланирование', top: '14%', left: '4%', d: '-4s' },
    { label: 'Управление партнерскими программами', top: '20%', right: '0%', d: '-6s', sm: true },
    { label: 'Специалист по маркетингу', top: '34%', left: '0%', d: '-2s', sm: true },
    { label: 'Маркетинг, ориентированный на результат', top: '2%', left: '22%', d: '-8s', sm: true },
    { label: 'Маркетинг роста', top: '48%', left: '8%', d: '-1s' },
    { label: 'Привлечение пользователей — UA', top: '74%', left: '0%', d: '-4s', sm: true },
    { label: 'Менеджер влияния', top: '58%', right: '6%', d: '-5s' },
    { label: 'Создатель влияния', bottom: '16%', left: '2%', d: '-2s' },
    { label: 'Web2App', bottom: '4%', right: '8%', d: '-6s' },
    { label: 'W2A', top: '10%', right: '18%', d: '-3s' },
    { label: 'Web2Web', top: '40%', right: '16%', d: '-8s' },
    { label: 'W2W', top: '70%', right: '20%', d: '-1s' },
];

function ClientCard({ item, duplicate, onSelect, isActive }) {
    const handleClick = (e) => {
        if (onSelect) {
            e.preventDefault();
            onSelect(item);
        }
    };

    return (
        <a href={`/cases/${item.id}`} onClick={handleClick} className={`client-card ${isActive ? 'client-card-active' : ''}`} tabIndex={duplicate ? -1 : 0} aria-hidden={duplicate} aria-pressed={isActive ? 'true' : 'false'}>
            {item.img && (
                <span className="client-card-logo">
                    <img src={item.img} alt="" />
                </span>
            )}
            <span className="client-card-body">
                <span className="client-card-cat">{item.category}</span>
                <span className="client-card-title">{item.title}</span>
                <span className="client-card-desc">{item.desc}</span>
            </span>
        </a>
    );
}

function GameCard({ item, duplicate, onSelect, isActive }) {
    const body = (
        <>
            <span className={`client-card-logo ${item.img ? '' : 'client-card-game-icon'}`} aria-hidden="true">
                {item.img ? (
                    <img src={item.img} alt="" />
                ) : (
                    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7.6 8.5h8.8a4.9 4.9 0 0 1 4.7 6.2l-.6 2.2a2.3 2.3 0 0 1-4.1 1l-1.2-1.5H8.8l-1.2 1.5a2.3 2.3 0 0 1-4.1-1l-.6-2.2a4.9 4.9 0 0 1 4.7-6.2Z" />
                        <path d="M8.2 11.6v2.8M6.8 13h2.8M15.6 12.6h.01M17.4 14.3h.01" />
                    </svg>
                )}
            </span>
            <span className="client-card-body">
                <span className="client-card-cat">{item.category}</span>
                <span className="client-card-title">{item.title}</span>
            </span>
        </>
    );

    const className = `client-card client-card-game ${isActive ? 'client-card-active' : ''}`;

    if (!onSelect) {
        return <div className={className} aria-hidden={duplicate ? 'true' : undefined}>{body}</div>;
    }

    return (
        <a
            href={`/cases/${item.id}`}
            onClick={(e) => { e.preventDefault(); onSelect(item); }}
            className={className}
            tabIndex={duplicate ? -1 : 0}
            aria-hidden={duplicate ? 'true' : undefined}
            aria-pressed={isActive ? 'true' : 'false'}
        >
            {body}
        </a>
    );
}

function PriceItem({ item }) {
    const [open, setOpen] = useState(false);

    return (
        <li className={`about-price-item ${open ? 'about-price-item-open' : ''}`}>
            <button
                type="button"
                className="about-price-row"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <span className="about-price-name">{item.name}</span>
                <span className="about-price-right">
                    {item.price && <span className="about-price-value">{item.price}</span>}
                    <span className="about-price-caret" aria-hidden="true">{open ? '−' : '+'}</span>
                </span>
            </button>
            {open && (
                <div className="about-price-details">
                    <div>
                        <strong>Как влияет на метрики и продажи</strong>
                        <p>{item.effect}</p>
                    </div>
                    <div>
                        <strong>Что предстоит клиенту</strong>
                        <p>{item.client}</p>
                    </div>
                </div>
            )}
        </li>
    );
}

function AboutPage() {
    const clients = [...cases, ...cases];
    const gamesRow = Array.from({ length: 8 }, () => games).flat();
    const [activeCase, setActiveCase] = useState(null);
    const [zoomedImage, setZoomedImage] = useState(null);
    const panelRef = useRef(null);
    const marqueeRef = useRef(null);

    const scrollToMarquee = () => {
        // Ждём кадр-два, чтобы React успел удалить панель из DOM: иначе
        // smooth-скролл считается по ещё высокому layout и упирается в кламп
        // по нижней границе страницы — бегущая строка встаёт у верхнего края.
        requestAnimationFrame(() => requestAnimationFrame(() => {
            marqueeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }));
    };

    const closeCase = () => {
        const closedId = activeCase?.id;
        setActiveCase(null);
        scrollToMarquee();
        // Возвращаем клавиатурный фокус на карточку закрытого кейса,
        // иначе после удаления кнопки он падает на body.
        if (closedId) {
            requestAnimationFrame(() => {
                document.querySelector(`.about-verticals .client-card[href="/cases/${closedId}"]`)
                    ?.focus({ preventScroll: true });
            });
        }
    };

    const handleSelect = (item) => {
        // Кейс закрывается только стрелкой вверх в его конце.
        // Повторный клик по открытой карточке просто возвращает к началу кейса.
        if (activeCase?.id === item.id) {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }
        trackGoal(GOALS.CASE_OPEN, { case: item.id });
        setActiveCase(item);
        // Панель появляется под бегущей строкой — прокручиваем к её началу
        // и при первом открытии, и при переключении на другой кейс.
        requestAnimationFrame(() => requestAnimationFrame(() => {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }));
    };

    return (
        <div className="service-page">
            <section className="about-hero" id="about">
                <div className="about-hero-tags" aria-hidden="true">
                    {heroTags.map((t, i) => (
                        <span
                            key={t.label}
                            className={`about-hero-tag ${t.sm ? 'hero-tag-sm' : ''} ${i >= 5 ? 'hero-tag-secondary' : ''}`}
                            style={{ top: t.top, left: t.left, right: t.right, bottom: t.bottom, animationDelay: t.d }}
                        >
                            {t.label}
                        </span>
                    ))}
                </div>
                <h1>Агентство роста цифровых продуктов</h1>
                <p className="about-hero-role">Занимается ростом цифровых продуктов — приложений и онлайн-сервисов. Разбирается, где продукт теряет деньги и пользователей, проводит оптимизацию и проверяет идеи на тестах. Проводит консультации с партнёрами для крупных компаний: Mail, Playrix, Verv и др.</p>
                <div className="about-hero-actions">
                    <a href="#contact" className="about-btn about-btn-primary">Обсудить задачу</a>
                </div>
            </section>

            <section className="about-verticals" id="about-projects" aria-label="Проекты">
                <div className="marquee" ref={marqueeRef}>
                    <div className={`marquee-track ${activeCase ? 'marquee-track-paused' : ''}`}>
                        {clients.map((item, i) => (
                            <ClientCard item={item} duplicate={i >= cases.length} key={`a-${i}`} onSelect={handleSelect} isActive={activeCase?.id === item.id} />
                        ))}
                    </div>
                </div>
                <div className="marquee marquee-games" aria-label="Игры">
                    <div className={`marquee-track marquee-track-reverse ${activeCase ? 'marquee-track-paused' : ''}`}>
                        {gamesRow.map((item, i) => (
                            <GameCard item={item} duplicate={i >= games.length} key={`g-${i}`} onSelect={item.hasCase ? handleSelect : undefined} isActive={activeCase?.id === item.id} />
                        ))}
                    </div>
                </div>
                <div ref={panelRef} className={`about-marquee-panel ${activeCase ? 'about-marquee-panel-open' : ''}`}>
                    {activeCase && (
                        <div className="about-marquee-panel-inner">
                            <div className="about-marquee-panel-box">
                                <div className="container">
                                    <div className="about-case-close-wrap">
                                        <button
                                            type="button"
                                            className="about-case-close"
                                            onClick={closeCase}
                                            aria-label="Закрыть кейс и вернуться к списку проектов"
                                        >
                                            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                                                <path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                        <span className="about-case-close-label">Закрыть кейс</span>
                                    </div>
                                    <CaseDetail key={activeCase.id} id={activeCase.id} compact onClose={closeCase} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className="about-block">
                <div className="container">
                    <Reveal animation="fade-in-bottom">
                        <h2 className="about-block-title">Цифры</h2>
                        <div className="about-stats">
                            {achievements.map((a) => (
                                <div className="about-stat" key={a.label}>
                                    <div className="about-stat-value">{a.value}</div>
                                    <div className="about-stat-label">{a.label}</div>
                                    <div className="about-stat-note">{a.note}</div>
                                </div>
                            ))}
                        </div>
                        <div className="about-top">
                            <div className="about-top-badge">#1</div>
                            <div>
                                <h3>30 Day Fitness Challenge — первое место в Top Charts</h3>
                                <p>Приложение поднялось в топ категории Health &amp; Fitness в App Store и держало позицию в первой тройке общих чартов Free Apps.</p>
                            </div>
                        </div>
                        <figure className="about-proof about-proof-post" onClick={() => setZoomedImage('linkedin')} style={{ cursor: 'zoom-in' }}>
                            <img src="/30day-top-charts-linkedin.jpg" srcSet="/30day-top-charts-linkedin-423.jpg 423w, /30day-top-charts-linkedin.jpg 846w" sizes="(max-width: 560px) 92vw, 504px" alt="Пост в LinkedIn о первом месте 30 Day Fitness Challenge по загрузкам в США и скриншот Top Charts Free Apps" loading="lazy" decoding="async" width="846" height="1316" />
                            <figcaption>Пост в LinkedIn: 30 Day Fitness — #1 по загрузкам в США и #5 в мире. Ниже — Top Charts Free Apps, где приложение занимает первое место.</figcaption>
                        </figure>
                        <figure className="about-proof" onClick={() => setZoomedImage('topcharts')} style={{ cursor: 'zoom-in' }}>
                            <Link to="/cases/fitness30" className="about-proof-link" aria-label="Открыть кейс 30-Day Fitness">
                                <img src="/top-charts-30day.jpg" srcSet="/top-charts-30day-400.jpg 400w, /top-charts-30day.jpg 800w" sizes="(max-width: 460px) 92vw, 408px" alt="30 Day Fitness Challenge — первое место в Top Charts Free Apps" loading="lazy" decoding="async" width="800" height="1732" />
                            </Link>
                            <figcaption>Скриншот Top Charts: 30 Day Fitness Challenge на первом месте в категории Health &amp; Fitness</figcaption>
                        </figure>
                    </Reveal>
                </div>
            </section>

            <section className="about-block">
                <div className="container">
                    <Reveal animation="fade-in-bottom">
                        <div className="about-geo">
                            <h2 className="about-block-title">🌍 География</h2>
                            <p>Работаем с продуктами на разных рынках мира онлайн — СНГ, Европа, Северная и Южная Америка: от первых покупок в новых гео до масштабирования на больших объёмах.</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="about-block" id="services">
                <div className="container">
                    <Reveal animation="fade-in-bottom">
                        <h2 className="about-block-title">Чем мы занимаемся</h2>
                        <div className="about-directions">
                            {directions.map((d, i) => (
                                <div className="about-direction" key={d.title}>
                                    <div className="about-direction-index">{String(i + 1).padStart(2, '0')}</div>
                                    <div>
                                        <h3>{d.title}</h3>
                                        <ul className="about-price-list">
                                            {d.items.map((it) => (
                                                <PriceItem item={it} key={it.name} />
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            <ContactSection />

            {zoomedImage && (
                <div className="image-lightbox" onClick={() => setZoomedImage(null)} role="dialog" aria-modal="true" aria-label="Увеличенное изображение">
                    <button className="image-lightbox-close" onClick={(e) => { e.stopPropagation(); setZoomedImage(null); }} aria-label="Закрыть">×</button>
                    {zoomedImage === 'linkedin' && (
                        <>
                            <img src="/30day-top-charts-linkedin.jpg" alt="Пост в LinkedIn о первом месте 30 Day Fitness Challenge" />
                            <p className="image-lightbox-caption">Пост в LinkedIn: 30 Day Fitness — #1 по загрузкам в США и #5 в мире. Ниже — Top Charts Free Apps, где приложение занимает первое место.</p>
                        </>
                    )}
                    {zoomedImage === 'topcharts' && (
                        <>
                            <img src="/top-charts-30day.jpg" alt="30 Day Fitness Challenge — первое место в Top Charts Free Apps" />
                            <p className="image-lightbox-caption">Скриншот Top Charts: 30 Day Fitness Challenge на первом месте в категории Health &amp; Fitness</p>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

// ---------- Переиспользуемые блоки главной (для A/B-вариантов) ----------

export function HeroBlock({ kicker, title, accent, subtitle, cta }) {
    return (
        <section className="about-hero" id="about">
            <div className="container">
                <p className="ab-kicker">{kicker}</p>
                <h1>{title}{accent && <span className="gradient-text"> {accent}</span>}</h1>
                <p className="about-hero-role">{subtitle}</p>
                <div className="about-hero-actions">
                    <a href="#contact" className="about-btn about-btn-primary">{cta}</a>
                </div>
            </div>
        </section>
    );
}

export function ServicesBlock() {
    return (
        <section className="about-block" id="services">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <h2 className="about-block-title">Чем мы занимаемся</h2>
                    <div className="about-directions">
                        {directions.map((d, i) => (
                            <div className="about-direction" key={d.title}>
                                <div className="about-direction-index">{String(i + 1).padStart(2, '0')}</div>
                                <div>
                                    <h3>{d.title}</h3>
                                    <ul className="about-price-list">
                                        {d.items.map((it) => (
                                            <PriceItem item={it} key={it.name} />
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export function CasesBlock() {
    return (
        <section className="about-block">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <h2 className="about-block-title">Кейсы</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
                        {cases.map((item) => (
                            <Link className="about-card" to={`/cases/${item.id}`} key={item.id} style={{ textDecoration: 'none', color: 'inherit', display: 'block', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px', background: 'rgba(255,255,255,.02)' }}>
                                <strong>{item.title}</strong>
                                <span>{item.desc}</span>
                            </Link>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export function StatsBlock() {
    return (
        <section className="about-block">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <h2 className="about-block-title">Цифры</h2>
                    <div className="about-stats">
                        {achievements.map((a) => (
                            <div className="about-stat" key={a.label}>
                                <div className="about-stat-value">{a.value}</div>
                                <div className="about-stat-label">{a.label}</div>
                                <div className="about-stat-note">{a.note}</div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export function GeoBlock() {
    return (
        <section className="about-block">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <div className="about-geo">
                        <h2 className="about-block-title">🌍 География</h2>
                        <p>Работаем с продуктами на разных рынках мира онлайн — СНГ, Европа, Северная и Южная Америка: от первых покупок в новых гео до масштабирования на больших объёмах.</p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export default AboutPage;