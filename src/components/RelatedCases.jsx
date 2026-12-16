import React from 'react';
import { Link } from 'react-router-dom';
import { cases, games } from '../data/content';

// Кейсы игр лежат отдельно от клиентских кейсов, но ведут на те же страницы.
const allCases = [...cases, ...games.filter((item) => item.hasCase)];

// Внутренние ссылки со страницы услуги на подтверждённые кейзы.
function RelatedCases({ ids = [], title = 'Примеры из практики' }) {
    const items = ids
        .map((id) => allCases.find((item) => item.id === id))
        .filter(Boolean);

    if (items.length === 0) return null;

    return (
        <section className="service-related">
            <h2>{title}</h2>
            <ul className="service-related-list">
                {items.map((item) => (
                    <li key={item.id}>
                        <Link to={`/cases/${item.id}`}>
                            <strong>{item.title}</strong>
                            <span>{typeof item.desc === 'string' ? item.desc : 'Подробности кейса'}</span>
                            <span className="service-related-arrow" aria-hidden="true">→</span>
                        </Link>
                    </li>
                ))}
            </ul>
            <Link to="/work" className="service-related-all">Все кейсы →</Link>
        </section>
    );
}

export default RelatedCases;
