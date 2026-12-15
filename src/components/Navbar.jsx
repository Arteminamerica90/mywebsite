import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">adcparium</Link>
                <ul className="nav-links">

                    <li><Link to="/work">Кейсы</Link></li>
                    <li><Link to="/career">Карьера</Link></li>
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
