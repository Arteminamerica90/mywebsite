import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { stripIcons } from '../utils/stripIcons';

function Navbar() {
    const [servicesOpen, setServicesOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">adcparium</Link>
                <ul className="nav-links">

                    <li
                        className="nav-dropdown-wrapper"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                    >
                        <a href="/#services" className="nav-dropdown-trigger">
                            Услуги <span className="dropdown-arrow">▾</span>
                        </a>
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
                    <li><a href="/#about">Обо мне</a></li>
                    <li><Link to="/career">Карьера</Link></li>
                </ul>
                <div className="nav-header-info">
                    <div className="nav-contacts">
                        <a href="mailto:arteminamerica@mail.ru">arteminamerica@mail.ru</a>
                        <a href="tel:+79150331967">+7 915 033 1967</a>
                    </div>
                    <Link to="/requisites" className="nav-requisites">Реквизиты</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
