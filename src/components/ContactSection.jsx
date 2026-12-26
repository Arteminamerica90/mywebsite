import React from 'react';
import ContactForm from './ContactForm';
import { Reveal } from './Reveal';

function ContactSection({
    title = 'Готовы к',
    accent = 'росту?',
    heading = 'Свяжитесь с нами',
    lead = '',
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
