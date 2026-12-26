import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import RelatedCases from '../components/RelatedCases';


function ServiceDev() {
    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="service-page">
            <div className="container service-content">
                <Reveal animation="fade-in-right">
                    <div className="service-header">
                        <h1>Разработка сайтов и приложений</h1>
                        <p className="lead">Создаем технологичные продукты, которые работают на ваш бизнес 24/7.</p>
                    </div>
                </Reveal>


                <div className="service-grid-detailed">
                    <Reveal animation="fade-in-bottom" delay={0.1}>
                        <div className="audit-item clickable-card" data-track="cta" data-placement="dev-card" onClick={scrollToContact}>
                            <div className="price-tag">от 3999 руб</div>
                            <h2>Web-разработка</h2>
                            <div>
                                {`От лендингов с высокой конверсией до сложных корпоративных порталов и e-commerce решений.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.2}>
                        <div className="audit-item clickable-card" data-track="cta" data-placement="dev-card" onClick={scrollToContact}>
                            <div className="price-tag">от 3999 руб</div>
                            <h2>Mobile Apps</h2>
                            <div>
                                {`Разработка нативных и кроссплатформенных мобильных приложений (iOS / Android) с продуманным UX.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.3}>
                        <div className="audit-item clickable-card" data-track="cta" data-placement="dev-card" onClick={scrollToContact}>
                            <div className="price-tag">от 3999 руб</div>
                            <h2>Backend & API</h2>
                            <div>
                                {`Проектирование надежной серверной части и интеграция с любыми внешними сервисами.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.4}>
                        <div className="audit-item clickable-card" data-track="cta" data-placement="dev-card" onClick={scrollToContact}>
                            <h2>Поддержка</h2>
                            <div>
                                {`Не просто сдаем проект, а сопровождаем его, внедряем обновления и следим за стабильностью.`.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((s, j) => <p key={j} style={{marginBottom: '0.8rem'}}>{s}</p>)}
                            </div>
                        </div>
                    </Reveal>
                </div>

                <RelatedCases ids={['joom', 'delivery-club']} />
            </div>

            <ContactSection
                title="Нужен"
                accent="новый продукт?"
                heading="Обсудить разработку"
                lead="Расскажите о задаче, сроках и текущем состоянии продукта. Предложу реалистичный следующий шаг."
            />
        </div>
    );
}

export default ServiceDev;
