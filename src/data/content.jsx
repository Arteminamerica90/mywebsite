// Главные результаты кейсов. Дублируются в карточках на главной, в бегущих
// строках и на /cases — поэтому это обычные строки, а не анимированные счётчики:
// результат должен читаться сразу, в том числе у карточек за пределами экрана.
export const cases = [
    { id: "avito", title: "Avito", result: "×2,8 органический трафик", desc: "SEO: 1 400 запросов в топ-3, +47% конверсия в контакт", category: "SEO", img: "/cases/avito-light.png" },
    { id: "duolingo", title: "Duolingo", result: "+82% органических установок", desc: "ASO: топ-10 в 12 странах, 14 локалей", category: "ASO", img: "/cases/duolingo-light.png" },
    { id: "tbank", title: "Т-Банк", result: "×3,4 вовлечённость", desc: "SMM: 420 000 подписчиков, −37% стоимость подписчика", category: "SMM", img: "/cases/tbank-light.png" },
    { id: "pokerstars", title: "PokerStars Casino", result: "+41% FTD", desc: "Казино · 18+: −23% CPA, честный онбординг", category: "Казино", img: "/cases/pokerstars-light.png" },
    { id: "winline", title: "Winline", result: "−27% CPA", desc: "Беттинг · 18+: +36% активных на 14-й день", category: "Беттинг", img: "/cases/winline-light.png" },
    { id: "revolut", title: "Revolut", result: "+120 000 клиентов", desc: "Финтех · Web2App: −31% стоимость одобренного клиента", category: "Финтех", img: "/cases/revolut-light.png" },
    { id: "skyeng", title: "Skyeng", result: "+26 000 студентов", desc: "Edtech · Web2App: −29% стоимость первого урока", category: "Edtech", img: "/cases/skyeng-light.png" },
    { id: "home-fitness", title: "Home Fitness", result: "12 500+ подписок", desc: "iOS, Web2App, Web2Web", category: "Здоровье и фитнес", img: "/hfwl-dark.png" },
    { id: "fiton", title: "FitOn", result: "150 000+ покупателей", desc: "Взрывной рост фитнес-сообщества", category: "Fitness platform", img: "/fiton-dark.png" },
    { id: "betterme", title: "BetterMe", result: "+50 000 платящих", desc: "Масштабирование Health & Fitness приложения", category: "Здоровье и фитнес", img: "/betterme-light.png" },
    { id: "30-day-fitness", title: "30-Day Fitness Challenge", result: "Более $1 277 000 покупок", desc: "$40 000 на креативы, 8 недель до плюса: 1050+ креативов", category: "", img: "/fitness30-light.png" },
    { id: "joom", title: "Joom", result: "Более $450 000 первых покупок", desc: "CIS и LatAm · электронная коммерция", category: "E-commerce", img: "/joom-light.png" },
    { id: "calm", title: "Calm", result: "+60 000 покупателей", desc: "За 3 месяца", category: "Mental Health", img: "/calm.png" },
    { id: "delivery-club", title: "Delivery Club", result: "+50 000 покупателей", desc: "За 3 месяца", category: "Food Delivery", img: "/delivery.jpg" },
    { id: "iq-option", title: "IQ Option", result: "+60 000 покупателей", desc: "За 4 недели · Web2App: квиз → демо-счёт → первый депозит", category: "Бинарные опционы", img: "/cases/iq-option.png" },
    { id: "twinby", title: "Twinby", result: "+15 000 покупателей подписки", desc: "За 4 недели · Web2App: квиз совместимости → первое сообщение", category: "Дейтинг", img: "/cases/twinby.png" },
    { id: "flo", title: "Flo", result: "+30 000 покупателей подписки", desc: "За 4 недели · Web2App: образовательный квиз → календарь", category: "Здоровье и фитнес", img: "/cases/flo.png" },
    { id: "radish", title: "Radish", result: "+20 000 покупателей подписки", desc: "За 4 недели · Web2Web: тизер истории → первая глава → подписка", category: "Чтение и подписки", img: "/cases/radish.png" },
];

// Игры во втором ряду бегущей строки. Карточки с hasCase открывают панель
// с подробным кейсом.
export const games = [
    { id: "hustle-castle", title: "Hustle Castle", result: "+90 000 покупателей", desc: "100–150 креативов · UGC и playable ads", category: "Games", img: "/hustle-castle.jpg", hasCase: true },
    { id: "tacticool", title: "Tacticool", result: "+50 000 покупателей", desc: "100–150 креативов · UGC и playable ads", category: "Games", img: "/tacticool.jpg", hasCase: true },
    { id: "war-robots", title: "War Robots", result: "+70 000 покупателей", desc: "4 сценария · 3 гипотезы · PvP-бои роботов", category: "Games", img: "/war-robots.jpg", hasCase: true },
    { id: "space-arena", title: "Space Arena", result: "ROAS 124% за 4 недели", desc: "$5 000 на тест · возврат игроков", category: "Games", img: "/space-arena.jpg", hasCase: true },
    { id: "evil-clicker", title: "Evil Clicker", result: "+15 000 покупателей", desc: "За 4 недели · мини-кликер в браузере", category: "Games", img: "/cases/evil-clicker.png", hasCase: true },
    { id: "age-of-magic", title: "Age of Magic", result: "+15 000 покупателей", desc: "За 4 недели · сборка отряда на вебе", category: "Games", img: "/cases/age-of-magic.png", hasCase: true },
    { id: "shadow-fight-3", title: "Shadow Fight 3", result: "+25 000 покупателей", desc: "За 4 недели · выбор школы и мини-дуэль", category: "Games", img: "/cases/shadow-fight-3.png", hasCase: true },
];
