import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { stripIcons } from '../utils/stripIcons';

function Navbar() {
    const [servicesOpen, setServicesOpen] = useState(false);

    const handleServicesClick = (event) => {
        // На сенсорных устройствах hover нет: первое касание открывает меню,
        // повторное — ведёт на страницу услуг.
        if (window.matchMedia('(hover: none)').matches && !servicesOpen) {
            event.preventDefault();
            setServicesOpen(true);
        }
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo" aria-label="Главная">
                    <img src="/logo.svg" alt="adcparium" width="32" height="32" style={{ display: 'block' }} />
                </Link>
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
                            to="/#services"
                            className="nav-dropdown-trigger"
                            onClick={handleServicesClick}
                            aria-haspopup="true"
                            aria-expanded={servicesOpen}
                        >
                            Услуги <span className="dropdown-arrow">▾</span>
                        </Link>
                        {servicesOpen && (
                            <ul className="nav-dropdown-menu">
                                <li><Link to="/services/audit">Аудит</Link></li>
                                <li><Link to="/services/dev">Разработка сайтов и приложений</Link></li>
                                <li><Link to="/services/analysis">Конкурентный анализ</Link></li>
                                <li><Link to="/services/appstore">{stripIcons('Публикация в AppStore')}</Link></li>
                                <li><Link to="/services/app-sales">Усиление продаж через приложение</Link></li>
                                <li><Link to="/services/web-sales">Усиление через веб-сайт</Link></li>
                                <li><Link to="/services/hr">{stripIcons('HR / Поиск талантов')}</Link></li>
                            </ul>
                        )}
                    </li>
                    <li><Link to="/work">Кейсы</Link></li>
                    <li><Link to="/career">Карьера</Link></li>
                    <li><Link to="/#about">Обо мне</Link></li>
                </ul>
                <div className="nav-contacts">
                    <a href="mailto:arteminamerica@mail.ru">arteminamerica@mail.ru</a>
                    <a href="tel:+79150331967">+7 915 033 1967</a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
