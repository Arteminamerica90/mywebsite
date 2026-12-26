import React from 'react';
import ContactSection from '../components/ContactSection';
import { Reveal } from '../components/Reveal';
import RelatedCases from '../components/RelatedCases';
import { getService } from '../data/services';


const servicePages = {
    'appstore': {
        icon: '📱',
        title: 'Публикация в App Store',
        subtitle: 'Подготовим приложение к публикации в App Store и проведём его через ревью.',
        sections: [
            { title: '📋 Подготовка и аудит', text: 'Проверяем готовность приложения к публикации по чек-листу Apple: иконки, скриншоты, описания, метаданные, политику конфиденциальности.' },
            { title: '🔑 ASO-оптимизация', text: 'Подбираем ключевые слова, пишем конверсионные описания на нужных языках, оформляем страницу в сторе так, чтобы она точнее конвертировала входящий трафик.' },
            { title: '🚀 Публикация и сопровождение', text: 'Берём на себя процесс подачи на ревью, общение с поддержкой Apple при возникновении вопросов и прохождение повторных ревью.' },
            { title: '📊 Результат', text: 'Приложение готово к публикации, страница в сторе оптимизирована, а при замечаниях есть план действий.' }
        ]
    },
    'app-sales': {
        icon: '📈',
        title: 'Усиление продаж через приложение',
        subtitle: 'Выстраиваем систему User Acquisition и монетизации для вашего мобильного приложения.',
        sections: [
            { title: '🎯 Аудит воронки', text: 'Анализируем текущие метрики: CPI, ROAS, Retention, LTV. Выявляем слабые места в воронке от клика на рекламу до первой покупки внутри приложения.' },
            { title: '🎨 Производство креативов', text: 'Разрабатываем рекламные материалы: UGC-видео, нативные ролики, статичные баннеры. Сотни гипотез — один работающий набор.' },
            { title: '⚡ Запуск и масштабирование', text: 'Запускаем кампании в Facebook Ads, Google UAC, Apple Search Ads, TikTok. Масштабируем то, что работает, отключаем то, что не работает.' },
            { title: '📊 Прозрачная аналитика', text: 'Настраиваем MMP (AppsFlyer / Adjust), сводный дашборд, еженедельные отчёты. Вы всегда знаете, откуда пришёл каждый пользователь и сколько он принёс.' }
        ]
    },
    'web-sales': {
        icon: '🌐',
        title: 'Усиление через веб-сайт',
        subtitle: 'Привлекаем целевой трафик на ваш сайт и превращаем посетителей в покупателей.',
        sections: [
            { title: '🔍 Аудит конверсии', text: 'Анализируем текущий сайт, посадочные страницы и воронку. Находим точки, где теряются потенциальные клиенты.' },
            { title: '📱 Web-воронки', text: 'Разрабатываем и тестируем высококонверсионные лендинги под каждый сегмент аудитории и рекламный канал.' },
            { title: '🌐 Трафик и медиабаинг', text: 'Привлекаем трафик через Facebook Ads, Google Ads, programmatic-сети. Оптимизируем ставки и аудитории для снижения стоимости лида.' },
            { title: '📊 ROI-ориентированный подход', text: 'Фокус не на кликах, а на реальных продажах. Отслеживаем сквозную аналитику от первого клика до закрытой сделки.' }
        ]
    },
    'hr': {
        icon: '👥',
        title: 'HR / Поиск талантов',
        subtitle: 'Находим лучших специалистов для вашей Growth-команды.',
        sections: [
            { title: '🎯 Подбор профильных специалистов', text: 'Ищем опытных UA-менеджеров, аналитиков, дизайнеров и разработчиков, специализирующихся на мобильном росте.' },
            { title: '🔍 Глубокий скрининг', text: 'Проводим технические интервью и интервью на софт-скиллы. Проверяем реальные кейсы и навыки работы с инструментами (MMP, Ads Managers).' },
            { title: '📈 Формирование команд', text: 'Помогаем выстроить структуру отдела маркетинга с нуля или усилить существующую команду ключевыми игроками.' },
            { title: '🤝 Сопровождение', text: 'Помогаем с онбордингом и адаптацией новых сотрудников в первые месяцы работы для достижения максимального результата.' }
        ]
    }
};

const relatedCaseIds = {
    'appstore': ['30-day-fitness', 'home-fitness', 'war-robots'],
    'app-sales': ['home-fitness', 'betterme', '30-day-fitness'],
    'web-sales': ['joom', 'home-fitness', 'delivery-club'],
    'hr': ['betterme', 'fiton', 'delivery-club'],
};

function GeneralServicePage({ serviceId }) {
    const service = servicePages[serviceId];
    const catalogService = getService(serviceId);

    if (!service) return null;

    return (
        <div className="service-page">
            <div className="container service-content">
                <Reveal animation="fade-in-right">
                    <div className="service-header">

                        <h1>{service.title}</h1>
                        {catalogService?.price && (
                            <div className="service-detail-meta">
                                <span className="service-detail-price">{catalogService.price}</span>
                                <span className="service-detail-meta-note">Стоимость работы; рекламный бюджет и сторонние расходы оплачиваются отдельно</span>
                            </div>
                        )}
                        <p className="lead">{service.subtitle}</p>
                    </div>
                </Reveal>
                <div className="service-grid-detailed">
                    {service.sections.map((section, i) => (
                        <Reveal animation="fade-in-bottom" delay={0.1 * i} key={i}>
                            <div className="audit-item clickable-card" data-track="cta" data-placement="service-card" onClick={() => {
                                const el = document.getElementById('contact');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}>
                                <h2>{section.title}</h2>
                                <div>
                                    {section.text.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/).map((sentence, j) => (
                                        <p key={j} style={{ marginBottom: '1rem' }}>{sentence.trim()}</p>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <RelatedCases ids={relatedCaseIds[serviceId] || []} />
            </div>

            <ContactSection
                title="Обсудим"
                accent="ваш продукт?"
                heading="Обсудить услугу"
                lead="Опишите задачу — подскажу, какой формат работы подойдёт и что понадобится на старте."
            />
        </div>
    );
}

export function AppStorePage() { return <GeneralServicePage serviceId="appstore" />; }
export function AppSalesPage() { return <GeneralServicePage serviceId="app-sales" />; }
export function WebSalesPage() { return <GeneralServicePage serviceId="web-sales" />; }
export function HrPage() { return <GeneralServicePage serviceId="hr" />; }
