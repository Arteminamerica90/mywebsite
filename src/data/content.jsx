import { CountUp } from '../components/CountUp';
import React from 'react';

export const cases = [
    { id: "hfwl", title: "Home Fitness", desc: <><CountUp end={12500} suffix="+" /> подписок (iOS, Web2App, Web2Web)</>, category: "Health & Fitness", img: "/hfwl.png" },
    { id: "fiton", title: "FitOn", desc: "Взрывной рост фитнес-сообщества", category: "Fitness platform", img: "/fiton.png" },
    { id: "betterme", title: "BetterMe", desc: "Масштабирование Health & Fitness приложения", category: "Health & Fitness", img: "/betterme.jpg" },
    { id: "fitness30", title: "30-Day Fitness", desc: <><CountUp end={1277000} prefix="$" /> покупок (Worldwide except Asia)</>, category: "Fitness Challenge", img: "/fitness30.jpg" },
    { id: "joom", title: "Joom", desc: <><CountUp end={450000} suffix="+" /> первых покупок (CIS, Latam)</>, category: "E-commerce", img: "/joom.png" },
    { id: "calm", title: "Calm", desc: "Привлечение осознанной аудитории", category: "Mental Health", img: "/calm.png" },
    { id: "delivery", title: "Delivery Club", desc: "Лидерство на рынке доставки еды", category: "Food Delivery", img: "/delivery.jpg" },
];

// Игры во втором ряду бегущей строки. Кейсов на сайте у них пока нет,
// поэтому карточки не открывают панель с подробностями.
export const games = [
    { id: "hustle-castle", title: "Hustle Castle", desc: "UGC-видео и playable ads для fantasy-стратегии", category: "Games", img: "/hustle-castle.jpg", hasCase: true },
    { id: "tacticool", title: "Tacticool", desc: "UGC-видео и playable ads для тактического шутера", category: "Games", img: "/tacticool.jpg", hasCase: true },
    { id: "war-robots", title: "War Robots", desc: "4 сценария креатива и 3 гипотезы для боёв роботов", category: "Games", img: "/war-robots.jpg", hasCase: true },
    { id: "space-arena", title: "Space Arena", desc: "ROAS 124% за 4 недели на бюджете $5 000", category: "Games", img: "/space-arena.jpg", hasCase: true },
];
