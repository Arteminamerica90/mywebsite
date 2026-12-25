import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import { serviceGroupsWithLinks } from '../data/services';

function ServicesIndexPage() {
    return (
        <div className="service-page services-index">
            <div className="container service-content">
                <Reveal animation="fade-in-right">
                    <header className="service-header">
                        <h1>Услуги для роста цифровых продуктов</h1>
                        <p className="lead">Стратегия, user acquisition, аналитика, креативы, публикации, платежи и партнёрские программы. У каждой услуги — понятный состав работ, цена и следующий шаг.</p>
                    </header>
                </Reveal>

                {serviceGroupsWithLinks.map((group) => (
                    <section className="services-group" id={group.id} key={group.id}>
                        <Reveal animation="fade-in-bottom">
                            <h2 className="services-group-title">{group.title}</h2>
                        </Reveal>
                        <div className="services-grid">
                            {group.services.map((service) => (
                                <Reveal animation="fade-in-bottom" key={service.slug}>
                                    <Link to={service.href} className="service-card-link">
                                        <span className="service-card-price">{service.price}</span>
                                        <strong>{service.name}</strong>
                                        <span className="service-card-desc">{service.effect}</span>
                                        <span className="service-card-arrow" aria-hidden="true">→</span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </section>
                ))}

                <ContactSection
                    title="Не нашли"
                    accent="нужную услугу?"
                    heading="Обсудить задачу"
                    lead="Опишите продукт и задачу. Подскажу, какая услуга подойдёт, и что можно сделать в первую очередь."
                />
            </div>
        </div>
    );
}

export default ServicesIndexPage;
