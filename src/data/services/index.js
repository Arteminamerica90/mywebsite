import { strategyGroup } from './strategy.js';
import { uaGroup } from './ua.js';
import { analyticsGroup } from './analytics.js';
import { creativeGroup } from './creative.js';
import { publishingGroup } from './publishing.js';
import { partnersGroup } from './partners.js';
import { offlineGroup } from './offline.js';
import { aiGroup } from './ai.js';
import { hrGroup } from './hr.js';

export const serviceGroups = [
  strategyGroup,
  uaGroup,
  analyticsGroup,
  creativeGroup,
  publishingGroup,
  partnersGroup,
  offlineGroup,
  aiGroup,
  hrGroup
];

// Плоский список: используется для страниц, поиска по slug и SEO.
export const allServices = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({
    ...service,
    group: group.title,
    groupId: group.id,
    legacy: Boolean(service.href),
    href: service.href || `/services/${service.slug}`
  }))
);

// Страницы, которые генерируются из данных. У части услуг есть отдельные
// «легаси»-страницы (аудит, разработка, App Store и т.д.) — они в этот список
// не попадают, но остаются доступны по своему href.
export const detailServices = allServices.filter((service) => !service.legacy);

export const servicesBySlug = Object.fromEntries(
  allServices.map((service) => [service.slug, service])
);

export const getService = (slug) => servicesBySlug[slug] || null;

// Для страницы /services: все услуги с рабочими ссылками. Легаси-услуги
// ведут на свои отдельные страницы, новые — на /services/:slug.
export const serviceGroupsWithLinks = serviceGroups.map((group) => ({
  ...group,
  services: group.services.map((service) => ({
    ...service,
    href: service.href || `/services/${service.slug}`
  }))
}));

// Для главной: раскрывающийся список «Чем мы занимаемся».
export const directions = serviceGroups.map((group) => ({
  title: group.title,
  items: group.services.map((service) => ({
    name: service.name,
    price: service.price,
    effect: service.effect,
    client: service.client,
    href: service.href || `/services/${service.slug}`
  }))
}));
