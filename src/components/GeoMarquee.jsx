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

const GEO_COPIES = 10;

function GeoMarquee() {
    const row = Array.from({ length: GEO_COPIES }, () => GEO_FLAGS).flat();

    return (
        <div className="marquee marquee-geo" aria-label="География работы">
            <div className="marquee-track marquee-geo-track">
                {row.map((item, i) => (
                    <span
                        className="geo-country"
                        key={`${item.label}-${i}`}
                        role="img"
                        aria-label={item.label}
                        aria-hidden={i >= GEO_FLAGS.length ? 'true' : undefined}
                        title={item.label}
                    >
                        <span className="geo-country-flag" aria-hidden="true">{item.flag}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default GeoMarquee;
