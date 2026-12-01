import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Breadcrumbs from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import RelatedCases from '../components/RelatedCases';


function ServiceAudit() {
    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="service-page">
            <Navbar />

            <div className="container service-content" style={{ paddingTop: '100px' }}>
                <Breadcrumbs />
                <Reveal animation="fade-in-right">
                    <div className="service-header">
                        <h1>Аудит вашего приложения</h1>
                        <p className="lead">Найдем точки роста и устраним ошибки, которые мешают вам масштабироваться.</p>
                    </div>
                </Reveal>


                <div className="service-grid-detailed">
                    <Reveal animation="fade-in-bottom" delay={0.1}>
                        <div className="audit-item clickable-card" onClick={scrollToContact}>
                            <h2>1. Технический аудит</h2>
                            <div>
                                {`Проверяем стабильность работы, скорость загрузки и наличие багов, которые влияют на удержание пользователей (Retention).`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.2}>
                        <div className="audit-item clickable-card" onClick={scrollToContact}>
                            <h2>2. Аудит ASO</h2>
                            <div>
                                {`Анализируем видимость приложения в App Store и Google Play. Оптимизируем ключевые слова, скриншоты и описание для роста органики.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.3}>
                        <div className="audit-item clickable-card" onClick={scrollToContact}>
                            <h2>3. Маркетинговый аудит</h2>
                            <div>
                                {`Изучаем ваши текущие рекламные кампании. Находим «дыры» в бюджете и предлагаем стратегии по снижению стоимости установки (CPI).`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.4}>
                        <div className="audit-item clickable-card" onClick={scrollToContact}>
                            <h2>4. Анализ воронки</h2>
                            <div>
                                {`Проходим путь пользователя от клика по рекламе до покупки. Находим этапы, на которых вы теряете деньги.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                </div>

                <RelatedCases ids={['hfwl', 'fiton', 'calm']} />
            </div>

            <ContactSection />
            <Footer />
        </div>
    );
}

export default ServiceAudit;
