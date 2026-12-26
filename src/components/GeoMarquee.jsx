import React from 'react';

// География работы: СНГ, Европа, Северная и Южная Америка.
// Список дублируется для бесшовной бегущей строки.
const GEO_FLAGS = [
    { flag: '🇺🇸', label: 'США' },
    { flag: '🇨🇦', label: 'Канада' },
    { flag: '🇲🇽', label: 'Мексика' },
    { flag: '🇧🇷', label: 'Бразилия' },
    { flag: '🇦🇷', label: 'Аргентина' },
    { flag: '🇬🇧', label: 'Великобритания' },
    { flag: '🇩🇪', label: 'Германия' },
    { flag: '🇫🇷', label: 'Франция' },
    { flag: '🇮🇹', label: 'Италия' },
    { flag: '🇪🇸', label: 'Испания' },
    { flag: '🇷🇺', label: 'Россия' },
    { flag: '🇰🇿', label: 'Казахстан' },
    { flag: '🇦🇺', label: 'Австралия' },
];

function GeoMarquee() {
    const row = [...GEO_FLAGS, ...GEO_FLAGS];

    return (
        <section className="geo-marquee-section" aria-label="География работы">
            <div className="marquee marquee-geo">
                <div className="marquee-track marquee-geo-track">
                    {row.map((item, i) => (
                        <span
                            className="geo-country"
                            key={`${item.label}-${i}`}
                            aria-hidden={i >= GEO_FLAGS.length ? 'true' : undefined}
                        >
                            <span className="geo-country-flag" aria-hidden="true">{item.flag}</span>
                            <span className="geo-country-name">{item.label}</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default GeoMarquee;
