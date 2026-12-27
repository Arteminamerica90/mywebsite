import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer" style={{ padding: '4rem 0', backgroundColor: '#0F1218', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container footer-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                
                <div className="footer-nav" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Link to="/cases" style={{ color: '#E2E8F0', textDecoration: 'none', transition: 'color 0.3s' }}>Кейсы</Link>
                    <Link to="/services" style={{ color: '#E2E8F0', textDecoration: 'none', transition: 'color 0.3s' }}>Услуги</Link>
                    <Link to="/career" style={{ color: '#E2E8F0', textDecoration: 'none', transition: 'color 0.3s' }}>Карьера</Link>
                    <Link to="/startups" style={{ color: '#E2E8F0', textDecoration: 'none', transition: 'color 0.3s' }}>Стартапы</Link>
                    <Link to="/#contact" data-track="cta" data-placement="footer" style={{ color: '#E2E8F0', textDecoration: 'none', transition: 'color 0.3s' }}>Контакты</Link>
                    <Link to="/privacy" style={{ color: '#E2E8F0', textDecoration: 'none' }}>Конфиденциальность</Link>
                    <Link to="/terms" style={{ color: '#E2E8F0', textDecoration: 'none' }}>Условия</Link>
                    <Link to="/requisites" style={{ color: '#E2E8F0', textDecoration: 'none' }}>Реквизиты</Link>
                    <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))} style={{ color: '#E2E8F0', background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}>Настройки cookie</button>
                </div>

                <div className="social-links" style={{ display: 'flex', gap: '1rem' }}>
                </div>

                <div className="footer-contacts">
                    <a href="mailto:arteminamerica@mail.ru" data-placement="footer">arteminamerica@mail.ru</a>
                    <a href="tel:+79150331967" data-placement="footer">+7 915 033 1967</a>
                </div>

                <p style={{ color: '#64748B', fontSize: '0.9rem', margin: 0 }}>&copy; {new Date().getFullYear()} adcparium. Все права защищены.</p>
            </div>
        </footer>
    );
}

export default Footer;
