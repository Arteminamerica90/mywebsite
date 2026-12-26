import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { cases, games } from '../data/content';
import { CaseDetail } from './CasePage';
import { GOALS, trackGoal } from '../utils/analytics';
import { directions } from '../data/services';

const achievements = [
    { value: <CountUp end={12500} suffix="+" />, label: 'подписок привлечено', note: 'Home Fitness, iOS / Web2App / Web2Web' },
    { value: <CountUp end={1277000} prefix="$" />, label: 'покупок в кейсе', note: '30-Day Fitness, весь мир, кроме Азии' },
    { value: <CountUp end={450000} suffix="+" />, label: 'первых покупок', note: 'Joom, CIS и LatAm' },
    { value: <CountUp end={100} suffix="+" />, label: 'креативов протестировано', note: 'гипотезы до масштабирования' },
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
                {item.result && <span className="client-card-result">{item.result}</span>}
                {item.desc && <span className="client-card-desc">{item.desc}</span>}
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
                {item.result && <span className="client-card-result">{item.result}</span>}
                {item.desc && <span className="client-card-desc">{item.desc}</span>}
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
                    {item.href && (
                        <Link to={item.href} className="about-price-link">Подробнее об услуге →</Link>
                    )}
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
        trackGoal(GOALS.CASE_OPEN, { case: item.id, source: 'home_panel' });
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
                    <a href="#contact" className="about-btn about-btn-primary" data-track="cta" data-placement="hero">Обсудить задачу</a>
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
                            <Link to="/cases/30-day-fitness" className="about-proof-link" aria-label="Открыть кейс 30-Day Fitness">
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
                        <Link to="/services" className="about-services-all">Все услуги и цены →</Link>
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
                    <a href="#contact" className="about-btn about-btn-primary" data-track="cta" data-placement="hero">{cta}</a>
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
                    <Link to="/services" className="about-services-all">Все услуги и цены →</Link>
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