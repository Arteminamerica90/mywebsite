import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { cases } from '../data/content';

function NotFoundPage() {
    return (
        <div className="service-page">
            <div className="container service-content not-found">
                <p className="not-found-code" aria-hidden="true">404</p>
                <h1>Страница не найдена</h1>
                <p className="lead">Адрес мог измениться или страница была удалена. Выберите один из разделов ниже или напишите мне — подскажу, где нужная информация.</p>

                <div className="not-found-links">
                    <Link className="ab-card ab-link-card" to="/">
                        <strong>Главная</strong>
                        <span>Обо мне, услуги и контакты.</span>
                    </Link>
                    <Link className="ab-card ab-link-card" to="/work">
                        <strong>Кейсы</strong>
                        <span>Примеры практической работы с продуктами.</span>
                    </Link>
                    <Link className="ab-card ab-link-card" to="/services/audit">
                        <strong>Аудит приложения</strong>
                        <span>Где продукт теряет деньги и пользователей.</span>
                    </Link>
                    <Link className="ab-card ab-link-card" to="/career">
                        <strong>Карьера</strong>
                        <span>Открытые роли и способ откликнуться.</span>
                    </Link>
                </div>

                <h2>Популярные кейсы</h2>
                <div className="not-found-links not-found-links-compact">
                    {cases.slice(0, 3).map((item) => (
                        <Link className="ab-card ab-link-card" to={`/cases/${item.id}`} key={item.id}>
                            <strong>{item.title}</strong>
                            <span>{item.category}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <ContactSection
                title="Не нашли"
                accent="нужное?"
                heading="Написать напрямую"
                lead="Опишите, что искали — подскажу ссылку или отвечу на вопрос."
            />
        </div>
    );
}

export default NotFoundPage;
