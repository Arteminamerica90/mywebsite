import React, { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cases, games } from '../data/content';
import { getService } from '../data/services';
import { SITE_URL } from '../data/seo';

const serviceTitles = {
    '/services/audit': 'Аудит',
    '/services/dev': 'Разработка сайтов и приложений',
    '/services/analysis': 'Конкурентный анализ',
    '/services/appstore': 'Публикация в App Store',
    '/services/app-sales': 'Усиление продаж через приложение',
    '/services/web-sales': 'Усиление через веб-сайт',
    '/services/hr': 'HR / Поиск талантов',
};

const pageTitles = {
    '/cases': 'Кейсы',
    '/career': 'Карьера',
    '/startups': 'Стартапы',
    '/privacy': 'Политика конфиденциальности',
    '/terms': 'Условия использования',
    '/cookies': 'Файлы cookie',
    '/requisites': 'Реквизиты',
};

function getItems(pathname) {
    const items = [{ label: 'Главная', to: '/' }];

    const caseMatch = pathname.match(/^\/cases\/([^/]+)$/);
    if (caseMatch) {
        const caseId = decodeURIComponent(caseMatch[1]);
        const caseTitle = [...cases, ...games].find((item) => item.id === caseId)?.title || 'Кейс';
        items.push({ label: 'Кейсы', to: '/cases' }, { label: caseTitle });
        return items;
    }

    if (pathname === '/services') {
        items.push({ label: 'Услуги' });
        return items;
    }

    if (pathname.startsWith('/services/')) {
        const slug = decodeURIComponent(pathname.slice('/services/'.length));
        const title = serviceTitles[pathname] || getService(slug)?.name || 'Услуга';
        items.push({ label: 'Услуги', to: '/services' }, { label: title });
        return items;
    }

    if (pageTitles[pathname]) {
        items.push({ label: pageTitles[pathname] });
        return items;
    }

    return null;
}

export default function Breadcrumbs() {
    const { pathname } = useLocation();
    const items = useMemo(() => getItems(pathname), [pathname]);

    useEffect(() => {
        // Крошки теперь подключаются один раз в App.jsx. Если пользователь
        // ушёл на главную или A/B-страницу, старую разметку нужно убрать.
        if (!items) {
            document.getElementById('breadcrumbs-schema')?.remove();
            return undefined;
        }

        let script = document.getElementById('breadcrumbs-schema');
        if (!script) {
            script = document.createElement('script');
            script.id = 'breadcrumbs-schema';
            script.type = 'application/ld+json';
            document.head.appendChild(script);
        }

        script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.label,
                item: `${SITE_URL}${item.to || pathname}`,
            })),
        });

        return () => {
            script.remove();
        };
    }, [items, pathname]);

    if (!items) return null;

    return (
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <ol>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <li key={`${item.label}-${index}`}>
                            {item.to && !isLast ? (
                                <Link to={item.to}>{item.label}</Link>
                            ) : (
                                <span aria-current="page">{item.label}</span>
                            )}
                            {!isLast && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
