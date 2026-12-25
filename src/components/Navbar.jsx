import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { stripIcons } from '../utils/stripIcons';

function Navbar() {
    const [servicesOpen, setServicesOpen] = useState(false);

    const handleServicesClick = (event) => {
        if (window.matchMedia('(hover: none)').matches && !servicesOpen) {
            event.preventDefault();
            setServicesOpen(true);
        }
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">adcparium</Link>
                <ul className="nav-links">

                    <li
                        className="nav-dropdown-wrapper"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                        onFocus={() => setServicesOpen(true)}
                        onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                        }}
                    >
                        <Link
                            to="/services"
                            className="nav-dropdown-trigger"
                            onClick={handleServicesClick}
                            aria-haspopup="true"
                            aria-expanded={servicesOpen}
                        >
                            Услуги <span className="dropdown-arrow">▾</span>
                        </Link>
                        {servicesOpen && (
                            <ul className="nav-dropdown-menu">
                                <li><Link to="/services">Все услуги</Link></li>
                                <li><Link to="/services/audit">Аудит</Link></li>
                                <li><Link to="/services/dev">Разработка сайтов и приложений</Link></li>
                                <li><Link to="/services/analysis">Конкурентный анализ</Link></li>
                                <li><Link to="/services/appstore">{stripIcons('Публикация в App Store')}</Link></li>
                                <li><Link to="/services/app-sales">Усиление продаж через приложение</Link></li>
                                <li><Link to="/services/web-sales">Усиление через веб-сайт</Link></li>
                                <li><Link to="/services/hr">{stripIcons('HR / Поиск талантов')}</Link></li>
                            </ul>
                        )}
                    </li>
                    <li><Link to="/work">Кейсы</Link></li>
                    <li><Link to="/career">Карьера</Link></li>
                </ul>
                <Link
                    to="/#contact"
                    className="nav-contact-link"
                    data-track="cta"
                    data-placement="navbar"
                >
                    Свяжитесь с нами
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
