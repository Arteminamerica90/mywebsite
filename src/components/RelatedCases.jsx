import React from 'react';
import { Link } from 'react-router-dom';
import { cases, games } from '../data/content';

// Кейсы игр лежат отдельно от клиентских кейсов, но ведут на те же страницы.
const allCases = [...cases, ...games.filter((item) => item.hasCase)];

// Внутренние ссылки со страницы услуги на подтверждённые кейсы.
function RelatedCases({ ids = [], title = 'Примеры из практики' }) {
    const items = ids
        .map((id) => allCases.find((item) => item.id === id))
        .filter(Boolean);

    if (items.length === 0) return null;

    return (
        <section className="service-related">
            <div className="related-section-head">
                <h2>{title}</h2>
                <Link to="/cases" className="related-section-link">Все кейсы →</Link>
            </div>
            <div className="related-cases-grid">
                {items.map((item) => (
                    <Link to={`/cases/${item.id}`} className="related-case-card" key={item.id}>
                        {item.img && (
                            <div className="related-case-media">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    loading="lazy"
                                    decoding="async"
                                    width="160"
                                    height="160"
                                />
                            </div>
                        )}
                        <div className="related-case-body">
                            {item.category && <span className="related-case-category">{item.category}</span>}
                            <strong className="related-case-title">{item.title}</strong>
                            <p className="related-case-desc">{item.desc}</p>
                            <span className="related-case-more">Смотреть кейс <span aria-hidden="true">→</span></span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default RelatedCases;
