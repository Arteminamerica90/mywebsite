import React from 'react';
import ContactForm from './ContactForm';
import { Reveal } from './Reveal';

function ContactSection({
    title = 'Готовы к',
    accent = 'росту?',
    lead = '',
}) {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <h2 className="section-title">{title} <span className="gradient-text">{accent}</span></h2>
                    {lead && <p className="contact-lead">{lead}</p>}
                </Reveal>
                <Reveal animation="fade-in-bottom" delay={0.15} className="contact-form-wrap">
                    <ContactForm />
                </Reveal>
            </div>
        </section>
    );
}

export default ContactSection;
