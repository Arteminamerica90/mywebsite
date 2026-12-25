import React from 'react';
import { Link, useParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import RelatedCases from '../components/RelatedCases';
import NotFoundPage from './NotFoundPage';
import { getService, serviceGroups } from '../data/services';

function ServiceDetailPage() {
    const { slug } = useParams();
    const service = getService(slug);

    if (!service || service.legacy) {
        return <NotFoundPage />;
    }

    const group = serviceGroups.find((item) => item.id === service.groupId);
    const siblings = (group?.services || [])
        .filter((item) => item.slug !== service.slug)
        .slice(0, 4)
        .map((item) => ({ ...item, href: item.href || `/services/${item.slug}` }));

    return (
        <div className="service-page service-detail">
            <div className="container service-content">
                <Reveal animation="fade-in-right">
                    <header className="service-detail-hero">
                        <p className="service-detail-kicker">{service.group}</p>
                        <h1>{service.name}</h1>
                        <div className="service-detail-meta">
                            <span className="service-detail-price">{service.price}</span>
                            <span className="service-detail-meta-note">Стоимость работы; рекламный бюджет и сторонние расходы оплачиваются отдельно</span>
                        </div>
                        <p className="lead">{service.lead}</p>
                        <div className="about-hero-actions">
                            <a href="#contact" className="about-btn about-btn-primary" data-track="cta" data-placement="service-hero">Обсудить задачу</a>
                            <Link to="/services" className="about-btn">Все услуги</Link>
                        </div>
                    </header>
                </Reveal>

                <div className="service-detail-layout">
                    <article className="service-detail-main">
                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section">
                                <h2>Когда это нужно</h2>
                                <ul className="service-detail-list service-detail-list-warn">
                                    {service.pain.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </section>
                        </Reveal>

                        {service.market && (
                            <Reveal animation="fade-in-bottom">
                                <section className="service-detail-section service-detail-market">
                                    <h2>Что предлагает рынок и чего не хватает</h2>
                                    <ul className="service-detail-list">
                                        {service.market.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                </section>
                            </Reveal>
                        )}

                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section">
                                <h2>Что я делаю</h2>
                                <ol className="service-detail-steps">
                                    {service.work.map((item, index) => (
                                        <li key={item}>
                                            <span className="service-detail-step-index">{String(index + 1).padStart(2, '0')}</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        </Reveal>

                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section">
                                <h2>Что вы получаете</h2>
                                <ul className="service-detail-list service-detail-list-check">
                                    {service.result.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </section>
                        </Reveal>

                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section service-detail-hard">
                                <h2>Почему это сложно</h2>
                                <ul className="service-detail-list">
                                    {service.complexity.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </section>
                        </Reveal>

                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section service-detail-easy">
                                <h2>Как с нами проще</h2>
                                <ul className="service-detail-list service-detail-list-check">
                                    {service.ease.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </section>
                        </Reveal>

                        <Reveal animation="fade-in-bottom">
                            <section className="service-detail-section">
                                <h2>Частые вопросы</h2>
                                <div className="service-faq">
                                    {service.faq.map((item) => (
                                        <details className="service-faq-item" key={item.q}>
                                            <summary>{item.q}</summary>
                                            <p>{item.a}</p>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        </Reveal>

                        <RelatedCases ids={service.cases} />
                    </article>

                    <aside className="service-detail-aside">
                        <div className="service-detail-card">
                            <p className="service-detail-card-label">Стоимость</p>
                            <p className="service-detail-card-price">{service.price}</p>
                            <p className="service-detail-card-text">{service.effect}</p>
                            <a href="#contact" className="about-btn about-btn-primary service-detail-card-btn" data-track="cta" data-placement="service-sidebar">Обсудить задачу</a>
                        </div>

                        {siblings.length > 0 && (
                            <div className="service-detail-card">
                                <p className="service-detail-card-label">Ещё в этом направлении</p>
                                <ul className="service-detail-siblings">
                                    {siblings.map((item) => (
                                        <li key={item.slug}>
                                            <Link to={item.href}>{item.name}</Link>
                                            <span>{item.price}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/services" className="service-detail-all">Все услуги →</Link>
                            </div>
                        )}
                    </aside>
                </div>
            </div>

            <ContactSection
                title="Обсудим"
                accent="вашу задачу?"
                heading="Обсудить задачу"
                lead="Опишите продукт, гео и что уже пробовали. Предложу следующий шаг и скажу, какие данные нужны для старта."
            />
        </div>
    );
}

export default ServiceDetailPage;
