import { CountUp } from '../components/CountUp';
import React from 'react';

export const cases = [
    { id: "home-fitness", title: "Home Fitness", desc: <><CountUp end={12500} suffix="+" /> подписок (iOS, Web2App, Web2Web)</>, category: "Health & Fitness", img: "/hfwl-dark.png" },
    { id: "fiton", title: "FitOn", desc: "Взрывной рост фитнес-сообщества", category: "Fitness platform", img: "/fiton-dark.png" },
    { id: "betterme", title: "BetterMe", desc: "Масштабирование Health & Fitness приложения", category: "Health & Fitness", img: "/betterme-dark.png" },
    { id: "30-day-fitness", title: "30-Day Fitness", desc: <><CountUp end={1277000} prefix="$" /> покупок (Worldwide except Asia)</>, category: "Fitness Challenge", img: "/fitness30-dark.png" },
    { id: "joom", title: "Joom", desc: <><CountUp end={450000} suffix="+" /> первых покупок (CIS, Latam)</>, category: "E-commerce", img: "/joom-dark.png" },
    { id: "calm", title: "Calm", desc: "Привлечение осознанной аудитории", category: "Mental Health", img: "/calm.png" },
    { id: "delivery-club", title: "Delivery Club", desc: "Лидерство на рынке доставки еды", category: "Food Delivery", img: "/delivery.jpg" },
    { id: "iq-option", title: "IQ Option", desc: "Web2App для бинарных опционов: квиз → приложение → первый депозит", category: "Бинарные опционы", img: "/cases/iq-option.svg" },
    { id: "dating", title: "Дейтинг", desc: "Web2App для дейтинга: квиз совместимости → первое сообщение и подписка", category: "Дейтинг", img: "/cases/dating.svg" },
    { id: "flo", title: "Flo", desc: "Web2App для женского здоровья: квиз → приложение → подписка", category: "Health & Fitness", img: "/cases/flo.svg" },
    { id: "radish", title: "Radish", desc: "Web2Web для чтения: тизер истории → регистрация → подписка", category: "Чтение и подписки", img: "/cases/radish.svg" },
];

// Игры во втором ряду бегущей строки. Карточки с hasCase открывают панель
// с подробным кейсом.
export const games = [
    { id: "hustle-castle", title: "Hustle Castle", desc: "Прогресс замка: UGC, playable ads и 100–150 креативов", category: "Games", img: "/hustle-castle.jpg", hasCase: true },
    { id: "tacticool", title: "Tacticool", desc: "Командная тактика: UGC, playable ads и 100–150 креативов", category: "Games", img: "/tacticool.jpg", hasCase: true },
    { id: "war-robots", title: "War Robots", desc: "4 сценария креатива и 3 гипотезы для боёв роботов", category: "Games", img: "/war-robots.jpg", hasCase: true },
    { id: "space-arena", title: "Space Arena", desc: "ROAS 124% за 4 недели на бюджете $5 000", category: "Games", img: "/space-arena.jpg", hasCase: true },
    { id: "idle-click", title: "Idle Click", desc: "Web2App для idle-игры: мини-кликер → установка → первая покупка", category: "Games", img: "/cases/idle-click.svg", hasCase: true },
    { id: "age-of-magic", title: "Age of Magic", desc: "Web2App для фэнтези-RPG: сборка отряда → установка → стартовый набор", category: "Games", img: "/cases/age-of-magic.svg", hasCase: true },
    { id: "shadow-fight-3", title: "Shadow Fight 3", desc: "Web2App для файтинга: выбор школы боя → мини-дуэль → первая покупка", category: "Games", img: "/cases/shadow-fight-3.svg", hasCase: true },
];
