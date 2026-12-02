import React from 'react';
import ContactForm from './ContactForm';
import { Reveal } from './Reveal';

function ContactSection({
    title = 'Готовы к',
    accent = 'росту?',
    heading = 'Свяжитесь с нами',
    lead = 'Расскажите о задаче — обсудим, подходим ли мы друг другу, и согласуем следующий шаг.',
}) {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <Reveal animation="fade-in-right">
                    <h2 className="section-title">{title} <span className="gradient-text">{accent}</span></h2>
                </Reveal>
                <div className="contact-container">
                    <Reveal animation="fade-in-bottom" className="contact-info">
                        <div>
                            <h3>{heading}</h3>
                            <p>{lead}</p>
                            <div className="contact-details">
                                <div className="detail-item">
                                    <span className="detail-label">Email</span>
                                    <p>arteminamerica@mail.ru</p>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Контакт</span>
                                    <p>+7 915 033 1967</p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.2}>
                        <ContactForm />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;
