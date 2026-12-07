import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import {
    HeroBlock,
    ServicesBlock,
    CasesBlock,
    StatsBlock,
    GeoBlock,
} from './AboutPage';

// 20 вариантов главной, Built на болях клиентов приложений:
// отток, слабый онбординг, неокупаемая монетизация, слабый ASO,
// нецепляющие креативы, пробелы в Web2App воронке, раздражающие пуши,
// отсутствие персонализации, платная стена, длинная регистрация,
// репутация в сторах, атрибуция и т.д.
// Каждый вариант — другая комбинация блока с главной и акцент на конкретной боли.
// Страницы закрыты от индексации в Seo.jsx, но доступны для счётчика.
const VARIANTS = [
    {
        n: 1,
        name: 'Отток и удержание',
        kicker: 'Боль приложений',
        title: '71% пользователей ',
        accent: 'удаляют приложение за 90 дней',
        subtitle: 'Остановим отток: найдём, на каком шаге пользователь теряет ценность, и починим воронку D1/D7/D30.',
        cta: 'Остановить отток',
        photo: true,
        blocks: ['hero', 'services', 'cases', 'stats'],
    },
    {
        n: 2,
        name: 'Онбординг и первая ценность',
        kicker: 'Первая секунда',
        title: 'Пользователь ',
        accent: 'не доходит до основной функции',
        subtitle: 'Исправим онбординг, чтобы пользователь за первый сеанс понял, зачем нужно приложение, и остался.',
        cta: 'Исправить онбординг',
        photo: false,
        blocks: ['hero', 'process', 'cases'],
    },
    {
        n: 3,
        name: 'Монетизация и подписка',
        kicker: 'Выручка, а не установки',
        title: 'Подписка ',
        accent: 'не окупает привлечение',
        subtitle: 'Пересоберём монетизацию под LTV: платная стена, пробный период и сегменты платящих.',
        cta: 'Настроить монетизацию',
        photo: false,
        blocks: ['hero', 'services', 'stats'],
    },
    {
        n: 4,
        name: 'ASO и видимость в сторах',
        kicker: 'Магазин приложений',
        title: 'Приложение ',
        accent: 'не находится в поиске',
        subtitle: 'Исправим метаданные, скриншоты и описание, чтобы приложение находилось и устанавливалось.',
        cta: 'Провести аудит ASO',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 5,
        name: 'Рекламные креативы',
        kicker: 'Креативы',
        title: 'Реклама ',
        accent: 'не цепляет аудиторию',
        subtitle: 'Протестируем 100+ гипотез креативов в Facebook, Google UAC и TikTok, чтобы снизить стоимость установки.',
        cta: 'Запустить тесты креативов',
        photo: false,
        blocks: ['hero', 'cases', 'services'],
    },
    {
        n: 6,
        name: 'Web2App воронка',
        kicker: 'Веб → приложение',
        title: 'Теряем ',
        accent: 'пользователей между вебом и приложением',
        subtitle: 'Наладим гибридную воронку: лендинг, онбординг, перенос пользователя в приложение без потерь.',
        cta: 'Собрать Web2App воронку',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 7,
        name: 'Push-уведомления',
        kicker: 'Пуши',
        title: 'Push-уведомления ',
        accent: 'раздражают вместо того, чтобы возвращать',
        subtitle: 'Настроим релевантные пуши по времени и поводу — без спама, с пользой для пользователя.',
        cta: 'Настроить пуши',
        photo: false,
        blocks: ['hero', 'services', 'stats'],
    },
    {
        n: 8,
        name: 'Персонализация',
        kicker: 'Один опыт на всех',
        title: 'Приложение ',
        accent: 'одинаково для всех пользователей',
        subtitle: 'Персонализируем контент, рекомендации и пуши под сегменты аудитории — поднимем удержание и LTV.',
        cta: 'Сделать персонализацию',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 9,
        name: 'D1/D7 удержание',
        kicker: 'Второй день',
        title: 'Пользователи ',
        accent: 'не возвращаются на следующий день',
        subtitle: 'Поработаем над D1/D7: первые минуты в приложении, привычка и повторные сессии.',
        cta: 'Повысить D1/D7',
        photo: false,
        blocks: ['hero', 'process', 'cases'],
    },
    {
        n: 10,
        name: 'Окупаемость рекламы',
        kicker: 'CAC и périodes',
        title: 'Реклама ',
        accent: 'не окупается за месяц',
        subtitle: 'Сократим период окупаемости привлечения пользователя — сосредоточимся на каналах с быстрой выручкой.',
        cta: 'Снизить CAC',
        photo: false,
        blocks: ['hero', 'services', 'stats'],
    },
    {
        n: 11,
        name: 'Модель монетизации',
        kicker: 'Подписка или покупка',
        title: 'Не выбрана ',
        accent: 'модель монетизации приложения',
        subtitle: 'Сравним подписку, внутренние покупки и рекламу — оставим ту, что приносит больше LTV.',
        cta: 'Подобрать модель',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 12,
        name: 'Честный ASO',
        kicker: 'Ожидания vs реальность',
        title: 'Описание в сторах ',
        accent: 'завышает ожидания пользователей',
        subtitle: 'Честный ASO и точные скриншоты приведут тех, кто останется — и снизит отток после установки.',
        cta: 'Честный аудит ASO',
        photo: false,
        blocks: ['hero', 'services', 'stats'],
    },
    {
        n: 13,
        name: 'Баланс рекламы',
        kicker: 'Реклама в приложении',
        title: 'Слишком ',
        accent: 'много рекламы, пользователи уходят',
        subtitle: 'Оптимизируем баланс между монетизацией и опытом, чтобы реклама не отбивала платящих.',
        cta: 'Оптимизировать рекламу',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 14,
        name: 'Регистрация',
        kicker: 'Вход в приложение',
        title: 'Длинная ',
        accent: 'регистрация отсекает пользователей',
        subtitle: 'Упростим вход: один тап через Google/Apple, без лишних полей — больше пользователей дойдут до ценности.',
        cta: 'Упростить регистрацию',
        photo: false,
        blocks: ['hero', 'process', 'cases'],
    },
    {
        n: 15,
        name: 'LTV вместо установок',
        kicker: 'Цель attracting',
        title: 'Гоняемся ',
        accent: 'за установками, а не за LTV',
        subtitle: 'Переориентируемся на пользователей, которые приносят выручку, а не просто качают приложение.',
        cta: 'Сфокусироваться на LTV',
        photo: false,
        blocks: ['hero', 'services', 'stats'],
    },
    {
        n: 16,
        name: 'Репутация в сторах',
        kicker: 'Оценки и отзывы',
        title: 'Плохие ',
        accent: 'оценки в сторах отбивают пользователей',
        subtitle: 'Поработаем над репутацией: ответим на отзывы, поблагодарим за высокие оценки, снизим негатив.',
        cta: 'Починить репутацию',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 17,
        name: 'Сегментация аудитории',
        kicker: 'Все в одной куче',
        title: 'Пользователи ',
        accent: 'не разделены на сегменты по поведению',
        subtitle: 'Разделим аудиторию по платежеспособности, активности и гео — каждому своё сообщение и предложение.',
        cta: 'Сделать сегментацию',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 18,
        name: 'Обещание ценности',
        kicker: 'Зачем приложение',
        title: 'Непонятно, ',
        accent: 'зачем нужно приложение',
        subtitle: 'Сформулируем четкое обещание ценности на экране приветствия и в магазине приложений.',
        cta: 'Сформулировать ценность',
        photo: false,
        blocks: ['hero', 'services'],
    },
    {
        n: 19,
        name: 'Платформы',
        kicker: 'iOS и Android',
        title: 'Потеря ',
        accent: 'пользователей между платформами',
        subtitle: 'Единая воронка на iOS и Android: одинаковая ценность, отдельная оптимизация под каждую платформу.',
        cta: 'Объединить воронки',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
    },
    {
        n: 20,
        name: 'Атрибуция каналов',
        kicker: 'Откуда платят',
        title: 'Непонятно, ',
        accent: 'какой канал приносит платящих',
        subtitle: 'Настроим атрибуцию: будем знать, какой источник даёт LTV, и будем масштабировать только его.',
        cta: 'Настроить атрибуцию',
        photo: true,
        blocks: ['hero', 'services', 'stats'],
    },
];

const BLOCKS = {
    hero: HeroBlock,
    services: ServicesBlock,
    cases: CasesBlock,
    stats: StatsBlock,
    geo: GeoBlock,
    process: () => (
        <section className="about-block">
            <div className="container">
                <Reveal animation="fade-in-bottom">
                    <h2 className="about-block-title">Как работаем</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
                        {[
                            { title: 'Разбор', text: 'Собираем факты по воронке, метрикам и точкам роста.' },
                            { title: 'Гипотезы', text: 'Отбираем идеи, которые можно проверить на данных.' },
                            { title: 'Тест', text: 'Проверяем и оставляем то, что работает.' },
                        ].map((step) => (
                            <div key={step.title} style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px', background: 'rgba(255,255,255,.02)' }}>
                                <strong>{step.title}</strong>
                                <span>{step.text}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    ),
};

export default function AbPage() {
    const { variant } = useParams();
    const number = Number(variant);
    const data = VARIANTS.find((item) => item.n === number);

    if (!data) return <Navigate to="/" replace />;

    return (
        <div className="ab-page">
            {data.blocks.map((name) => {
                const Block = BLOCKS[name];
                if (!Block) return null;
                if (name === 'hero') {
                    return (
                        <Block
                            key={name}
                            photo={data.photo}
                            kicker={data.kicker}
                            title={data.title}
                            accent={data.accent}
                            subtitle={data.subtitle}
                            cta={data.cta}
                        />
                    );
                }
                return <Block key={name} />;
            })}

            <ContactSection />
        </div>
    );
}

export function AbIndex() {
    return <Navigate to="/" replace />;
}
