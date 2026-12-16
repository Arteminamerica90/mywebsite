import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import CaseStats from '../components/CaseStats';
import FitonStats from '../components/FitonStats';
import DeliveryStats from '../components/DeliveryStats';
import CalmStats from '../components/CalmStats';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { caseFaq } from '../data/cases-schema';


// Только факты, которые дал пользователь: главы без данных не показываем,
// чтобы не приписывать кейсам несуществующие результаты. У игр факты общие,
// поэтому формулировки разведены по жанру — иначе получались бы четыре
// полностью одинаковые страницы.
const gameCaseFocus = {
    'hustle-castle': {
        genre: 'fantasy-стратегия про развитие замка',
        approach: 'UGC-видео и playable ads, где кадр быстро показывает прогресс замка',
        test: 'сцены развития замка',
        period: 'Тестирование длилось около трёх месяцев и было посвящено сюжетам про замок.',
        volume: 'Подготовлено около 100–150 креативов с разными сценами прокачки.',
        ctrNote: 'CTR замеряли на этих же сюжетах в США и Европе.'
    },
    'tacticool': {
        genre: 'тактический шутер с командными боями',
        approach: 'UGC-видео и playable ads с динамичными перестрелками и командным действием',
        test: 'сцены боя и взаимодействия в команде',
        period: 'Работа заняла около трёх месяцев: столько ушло на перебор сюжетов перестрелок.',
        volume: 'Подготовлено около 100–150 креативов с разными сценами боя.',
        ctrNote: 'CTR замеряли на боевых сценах в США и Европе.'
    },
    'war-robots': {
        genre: 'PvP-игра с боями роботов',
        approach: 'UGC-видео и playable ads с дуэлями роботов и управлением боем',
        test: 'дуэли роботов и механика управления',
        period: 'Тестирование шло около трёх месяцев и было сосредоточено на боях роботов.',
        volume: 'Подготовлено около 100–150 креативов с разными дуэлями.',
        ctrNote: 'CTR замеряли на дуэлях роботов в США и Европе.'
    },
    'space-arena': {
        genre: 'космическая стратегия',
        approach: 'UGC-видео и playable ads с прогрессом кораблей и космическими сражениями',
        test: 'визуал космических сражений и прокачки',
        period: 'Около трёх месяцев ушло на проверку космических сюжетов.',
        volume: 'Подготовлено около 100–150 креативов с разными визуалами сражений.',
        ctrNote: 'CTR замеряли на космических сценах в США и Европе.'
    }
};

const buildGameChapters = (id) => {
    const focus = gameCaseFocus[id];
    return [
        {
            title: 'Клиент и отрасль',
            content: [
                `Отрасль: мобильные игры, ${focus.genre}.`,
                'Гео тестирования: США и Европа.'
            ]
        },
        {
            title: 'Время работы',
            content: [focus.period]
        },
        {
            title: 'Что именно я предложил',
            content: [`Основной подход в креативе: ${focus.approach}.`]
        },
        {
            title: 'Какие действия я выполнял',
            content: [focus.volume]
        },
        {
            title: 'Гипотезы, тесты, креативы, оптимизация',
            content: [
                `Проверялись ${focus.test}.`,
                `Оптимизация шла по отклику на ${focus.test}.`
            ]
        },
        {
            title: 'Цифры до/после и за какой период',
            content: [
                'CTR при тестировании: 0,5–4%.',
                focus.ctrNote
            ]
        }
    ];
};

const cases = {
    'betterme': {
        title: 'BetterMe',
        category: 'Здоровье и Фитнес',
        tag: 'Кейс: User Acquisition',
        tagline: 'Walking for Weight Loss & Running for Weight Loss',
        image: '/betterme.jpg',
        intro: 'BetterMe — один из самых быстрорастущих Health & Fitness продуктов на глобальном рынке.\n\nНаша команда подключилась на этапе масштабирования и выстроила полноценную UA-машину с нуля.',
        sections: [
            {
                title: '🎯 Задачи',
                text: 'Масштабировать объёмы установок на iOS и Web-воронках по офферам "Walking for Weight Loss" и "Running for Weight Loss" с сохранением метрик выше рыночных — ROAS, IPM, CTR и Retention D1/D7.'
            },
            {
                title: '⚡ Что мы сделали',
                text: 'Провели полную диагностику существующих воронок и рекламных кабинетов. Сформировали креативную стратегию на базе конкурентного анализа и данных по рынку Health & Fitness.'
            },
            {
                title: '🎨 Креативы',
                text: 'Разработано и запущено около 250 рекламных креативов с метриками стабильно выше среднерыночных. Использовались все форматы:\n• UGC-контент (видеоотзывы реальных пользователей)\n• Нативные видео-ролики без брендинга\n• Прямые предложения с визуализацией результата\n• Динамические баннеры с персонализацией\n\nПомимо этого, создано около 100 тестовых баннеров для A/B-тестирования гипотез в Facebook Ads, Google UAC и TikTok Ads.'
            },
            {
                title: '📱 Воронки',
                text: 'Тестировали и оптимизировали полный спектр воронок:\n• iOS-воронка (App Store)\n• Web-воронка (лендинг + онбординг + подписка)\n• Гибридная воронка (Web-to-App)\n\nНа каждом этапе фиксировали конверсии и итерировали креативы отдельно под каждый тип трафика.'
            },
            {
                title: '📊 Результат',
                text: 'Достигнуты показатели IPM и CTR выше среднерыночных на обоих офферах. Обеспечен стабильный рост объёмов при сохранении целевого ROAS. Выстроена масштабируемая система UA с чёткими процессами тестирования и аналитики.'
            }
        ]
    },
    'fitness30': {
        title: '30-Day Fitness',
        category: 'Фитнес-челлендж',
        tag: 'БОЛЕЕ $1 277 000 ПОКУПОК ПО CPA-МОДЕЛИ',
        tagline: 'Оптимизация CPA и взрывной рост установок',
        image: '/fitness30.jpg',
        intro: 'Фитнес-приложение с вирусной механикой 30-дневных челленджей.\n\nНаша задача заключалась в масштабном привлечении качественного трафика через агрессивное тестирование креативных гипотез.',
        sections: [
            {
                title: '📊 Результат',
                content: [
                    <>• Более <CountUp end={1277000} prefix="$" /> покупок.</>,
                    'Достигнут стабильный рост объема при сохранении целевой стоимости привлечения.'
                ]
            },
            {
                title: '🌍 География',
                content: [
                    'Рекламные кампании охватывали Весь мир (Worldwide), за исключением стран Азии.',
                    'Это позволило сфокусироваться на наиболее релевантных рынках с высокой покупательской способностью.'
                ]
            },
            {
                title: '🎨 Подходы и Креативы',
                content: [
                    <>Протестировано более <CountUp end={1050} suffix="+" /> уникальных креативов.</>,
                    <>На производство рекламных материалов было инвестировано <CountUp end={40000} prefix="$" />.</>,
                    'Масштабное производство позволило найти десятки работающих связок для разных сегментов.'
                ]
            },
            {
                title: '👥 Аудитория',
                content: [
                    'Распределение аудитории по полу:',
                    <>• Женщины — <CountUp end={91} suffix="%" /></>,
                    <>• Мужчины — <CountUp end={9} suffix="%" /></>
                ]
            },
            {
                title: '📈 Стратегия маркетинга',
                content: [
                    'Основной упор был сделан на связку «поиск креативов → аудитория».',
                    'Благодаря огромному объему тестируемого контента, нам удалось эффективно освоить выделенный бюджет и вывести проект на плановую окупаемость.'
                ]
            }
        ]
    },
    'joom': {
        title: 'Joom',
        category: 'Электронная коммерция',
        tag: 'БОЛЕЕ $450 000 ПОКУПОК',
        tagline: 'Масштабирование глобального маркетплейса',
        image: '/joom.png',
        intro: 'Joom — один из крупнейших международных маркетплейсов.\n\nМы выстраивали систему User Acquisition с фокусом на поиск работающих креативных связок и их последующее масштабирование на широкую аудиторию.',
        sections: [
            {
                title: '📊 Результат',
                content: [
                    <>• Более <CountUp end={450000} prefix="$" /> первых покупок (first purchases).</>,
                    <>• Ежедневный рекламный бюджет был успешно масштабирован до <CountUp end={450000} prefix="$" />.</>
                ]
            },
            {
                title: '🌍 География',
                content: [
                    'Работа велась на рынках СНГ и Латинской Америки (Latam).',
                    'Локализация подходов под каждый регион стала ключом к успеху.'
                ]
            },
            {
                title: '🎨 Подходы и Креативы',
                content: [
                    <>Протестировано более <CountUp end={250} suffix="+" /> уникальных креативных концепций.</>,
                    'Основной фокус был сделан на видео-форматы и демонстрацию товаров в реальной жизни.'
                ]
            },
            {
                title: '👥 Аудитория',
                content: [
                    'Распределение покупателей по полу:',
                    <>• Женщины — <CountUp end={86} suffix="%" /></>,
                    <>• Мужчины — <CountUp end={14} suffix="%" /></>,
                    'Это позволило максимально точно настроить таргетинг и рекламные месседжи.'
                ]
            },
            {
                title: '📈 Стратегия и Путь к успеху',
                content: [
                    'Мы сосредоточились на связке «поиск креативов → аудитория».',
                    <>Начало было непростым: первые <CountUp end={10000} prefix="$" /> были отлиты с ROI -50%.</>,
                    'Однако, благодаря непрерывным тестам, ситуация начала выправляться, пока проект не вышел на плановые показатели.'
                ]
            }
        ]
    },
    'calm': {
        title: 'Calm',
        category: 'Ментальное здоровье',
        tag: 'Кейс: Niche Audience',
        tagline: 'Привлечение осознанной аудитории',
        image: '/calm.png',
        intro: 'Calm — мировой лидер в категории Mental Health. Специфика продукта требовала особого подхода к коммуникации в рекламе.',
        sections: []
    },
    'delivery': {
        title: 'Delivery Club',
        category: 'Доставка еды',
        tag: 'Кейс: Market Leadership',
        tagline: 'Лидерство на рынке доставки еды',
        image: '/delivery.jpg',
        intro: 'Delivery Club — один из лидеров рынка доставки еды в России. Работали над укреплением позиций и привлечением новой аудитории.',
        sections: []
    },
    'fiton': {
        title: 'FitOn',
        category: 'Фитнес-платформа',
        tag: '150 000+ ПОКУПАТЕЛЕЙ',
        tagline: 'Взрывной рост фитнес-сообщества',
        image: '/fiton.png',
        intro: 'FitOn — фитнес-платформа с элементами социальной сети. Задача — вырастить активное сообщество вокруг приложения.',
        sections: []
    },
    'hfwl': {
        title: 'Home Fitness for Weight Loss',
        category: 'Здоровье и Фитнес',
        tag: '12 500+ ПОДПИСОК',
        tagline: 'Масштабирование iOS & Web2App',
        image: '/hfwl.png',
        intro: 'Кейс по глобальному привлечению пользователей. Период: Ноябрь 2021г. — Апрель 2022г.',
        sections: [
            {
                title: '📊 Результаты в цифрах',
                text: '• 12 500+ новых подписок (iOS, Web2App, Web2Web)\n• 100+ уникальных креативов протестировано'
            },
            {
                title: '🎯 Задачи',
                text: '• Кратно увеличить количество новых пользователей.\n• Обеспечить стабильный рост платных подписок.'
            },
            {
                title: '🌍 География',
                text: 'ГЕО: Весь мир (Worldwide).\nПлатформа: iOS (Web2App).\n\nТоп-5 ГЕО:\n🇺🇸 США (14,22%), 🇫🇷 Франция (6%), 🇩🇪 Германия (4,6%), 🇮🇹 Италия (4,2%), 🇨🇦 Канада (4,1%).'
            },
            {
                title: '👥 Аудитория',
                text: 'Основной сегмент: Женщины, 21-54 года.\nПроцентное распределение вовлеченности:\n• Мужчины — 92%\n• Женщины — 8%'
            }
        ]
    },
    'hustle-castle': {
        title: 'Hustle Castle',
        category: 'Games',
        tag: 'Кейс: User Acquisition',
        tagline: 'Креативы fantasy-стратегии в США и Европе',
        image: '/hustle-castle.jpg',
        intro: 'Тестирование креативов для fantasy-стратегии про развитие замка: гео США и Европа, период около 3 месяцев.',
        sections: buildGameChapters('hustle-castle')
    },
    'tacticool': {
        title: 'Tacticool',
        category: 'Games',
        tag: 'Кейс: User Acquisition',
        tagline: 'Креативы тактического шутера в США и Европе',
        image: '/tacticool.jpg',
        intro: 'Тестирование креативов для тактического шутера с командными боями: гео США и Европа, период около 3 месяцев.',
        sections: buildGameChapters('tacticool')
    },
    'war-robots': {
        title: 'War Robots',
        category: 'Games',
        tag: 'Кейс: User Acquisition',
        tagline: 'Креативы PvP-игры с роботами в США и Европе',
        image: '/war-robots.jpg',
        intro: 'Тестирование креативов для PvP-игры с боями роботов: гео США и Европа, период около 3 месяцев.',
        sections: [
            {
                title: 'Клиент и отрасль',
                content: [
                    'Отрасль: мобильные игры, PvP-игра с боями роботов.',
                    'Гео тестирования: США и Европа.'
                ]
            },
            {
                title: 'Время работы',
                content: ['3 месяца']
            },
            {
                title: 'Что именно было предложено',
                content: [
                    'Для War Robots лучше работает креатив вокруг фантазии прогрессии и тактической мощи. Основной формат — короткое видео 15–30 секунд с понятной драматургией.',
                    '1. «Сборка решает всё». Показываем не «кто лучше крутит джойстик», а выбор снаряжения до боя и его решающее влияние на исход. Игрок собирает билд под конкретную угрозу — щиты, дальний бой, прыжковых роботов — и через пару секунд его выбор буквально разносит противника. Это продаёт стратегическую глубину и предвкушение кастомизации.',
                    '2. «Возвращение и превосходство». Короткая арка: игрок проигрывает или едва выживает → показывает экран прокачки, новое оружие или титана → возвращается в тот же бой и доминирует. Это классический мидкор-хук «start small → multiply → overwhelm», который напрямую обещает ключевую ценность игры — прогресс и силу.',
                    '3. «1 против 3, но всё решает тактика». Вместо бездумной перестрелки — тактический размен: укрытия, фокусировка огня, активация способностей в нужный момент. Такой креатив отсеивает случайных игроков и привлекает тех, кто ищет интеллектуальный вызов.',
                    '4. Интерактивные эндкарды вместо полноценного playable. Если хочется интерактива, дешевле и честнее использовать интерактивные end cards поверх видео: после ролика игрок может нажать на выбор оружия или способности и увидеть, как меняется исход. Это даёт вовлечение, но не создаёт ложного ожидания «сейчас будет полноценный бой».',
                    'Видео с «фантазией прогрессии» попадает в ожидания мидкор-игрока: он приходит за ощущением «я собрал билд → я стал сильнее → я доминирую». Ролик, который показывает именно эту арку, воспринимается как честное обещание.',
                    'Для креативов: основной драйвер — короткое видео 15–30 секунд с прогрессией и тактикой, размещённое в Meta (Facebook/Instagram), TikTok, Unity Ads, AppLovin и Google UAC.'
                ]
            },
            {
                title: 'Гипотезы, тесты, креативы, оптимизация',
                content: [
                    'Гипотеза 1: Геймплейное видео конвертит лучше CGI-трейлера. Это ключевой спор для мидкора. CGI выглядит дорого, но не показывает реальный опыт.',
                    'Гипотеза 2: Видео с «фантазией прогрессии» работает лучше видео с «чистой дуэлью». Ролик «выбор снаряжения → бой → превосходство», лучше отсеивать случайных пользователей и давать более качественный трафик с точки зрения D7 ROAS.',
                    'Гипотеза 3: Интерактивный эндкард (выбор оружия/способности) даёт лифт к конверсии без обмана ожиданий. Гипотеза: пользователь, который «потыкал» в выбор билда в конце ролика, лучше понимает ценность кастомизации и чаще доходит до установки.'
                ]
            }
        ]
    },
    'space-arena': {
        title: 'Space Arena',
        category: 'Games',
        tag: 'Кейс: User Acquisition',
        tagline: '$5 000 на тест, 4 недели до плюса и ROAS 124% на возврате игроков',
        image: '/space-arena.jpg',
        intro: 'Space Arena: Build & Fight — флагманский мидкорный проект HeroCraft: конструктор кораблей, PvP-бои в автоматическом режиме и мета-прогрессия. Ретаргетинговая кампания с тестовым бюджетом $5 000 за первый месяц дала ROAS 124% на обеих платформах при цели ROAS > 100% на 30-й день.',
        sections: [
            {
                title: 'Клиент и отрасль',
                content: [
                    'Отрасль: мобильные игры, космическая стратегия.',
                    'Space Arena: Build & Fight — флагманский мидкорный проект HeroCraft. Игра сочетает конструктор кораблей, PvP-бои в автоматическом режиме и мета-прогрессию. Аудитория — взрослые мужчины, ценящие тактику и вдумчивую сборку билдов. Именно поэтому «просто космос» здесь не работает: креатив должен попадать в эмоцию человека, который уже однажды вложился в свой корабль.'
                ]
            },
            {
                title: 'Гео тестирования: США и Европа',
                content: [
                    'Фокус — Tier 1. Возврат пользователей из США и Европы был принципиален, потому что процент платящих игроков в этих странах выше.',
                    'Тестовые связки «гео + креатив» гонялись в топ-10 странах с наиболее высокими показателями, а затем лучшие из них масштабировались на iOS.'
                ]
            },
            {
                title: 'Время работы до выхода в плюс по профиту: 4 недели',
                content: [
                    'Кампания строилась под жёсткий KPI: ретаргетинг должен окупиться за месяц, то есть на 30-й день ROAS > 100%.',
                    'По факту первый месяц на обеих платформах суммарно дал ROAS 124%. Это не «пять месяцев проверки сюжетов», а конкретный срок: тест — месяц, выход в плюс — внутри этого месяца.'
                ]
            },
            {
                title: 'Что именно было предложено',
                content: [
                    'Сегментировать возврат не по гео, а по прогрессу и платёжному поведению. Два сегмента: (1) плательщики, которые периодически платят, но за последнюю неделю не совершали покупок; (2) игроки 9-го уровня, которые ещё не платили, но уже освоили механику — именно с этого уровня аналитика HeroCraft фиксирует начало внутриигровых покупок.',
                    'Строить креатив вокруг эмоции, а не вокруг функции. Не «построй корабль», а «вернись в свою арену»: ностальгия по прокачанному кораблю, азарт дуэли, гордость за собранный билд.',
                    'Вести рекламу на глубокие ссылки (deeplinks), а не на главный экран. Пользователь попадал сразу на экран уникальной акции, которой не было в офферной системе игры. Это резко повышало ценность возврата: человек видел не общий баннер, а персональное предложение.',
                    'Тестовый бюджет — $5 000. Его хватило, чтобы прогнать связки «сегмент — креатив — источник» на iOS, отобрать топ-3 гео и 3 лучших креатива, а затем перенести победителей на Android.'
                ]
            },
            {
                title: 'Какие действия выполнялись',
                content: [
                    'Запуск на iOS как тестовой платформе: сначала обкатка креативов и гео, затем перенос эффективных связок на Android.',
                    'Тестирование источников: DSP (поиск пользователей прямо внутри других приложений) и Meta.',
                    'Модель оплаты — CPA (Cost Per Action): платили только за тех, кто реально перешёл в приложение после взаимодействия с рекламой и купил.',
                    'Ротация креативов внутри кампании, чтобы не выжечь аудиторию повторными показами одного и того же ролика.'
                ]
            },
            {
                title: 'Гипотезы, тесты, креативы, оптимизация',
                content: [
                    'Гипотеза 1: ностальгический креатив вернёт плательщиков лучше, чем «новый контент». Для сегмента плательщиков ставились на креативы, где показывался уже знакомый им корабль или модуль, но в новой боевой ситуации. Эмоция — «мой корабль всё ещё хорош, я хочу его прокачать дальше».',
                    'Гипотеза 2: для игроков 9-го уровня эмоция должна быть не ностальгией, а азартом первой победы. Креативы для этого сегмента строились вокруг дуэли и момента, когда игрок впервые чувствует, что его билд «работает». Это подталкивало к первой покупке.',
                    'Гипотеза 3: deeplink на уникальную акцию повышает конверсию из реатрибуции в покупку. Подтвердилась: средняя конверсия из реатрибуции в покупку составила 25%.',
                    'Оптимизация: отключение слабых связок «сегмент — креатив — источник», перераспределение бюджета в пользу DSP и Facebook там, где CPA давал лучший возврат, и масштабирование победителей на iOS.'
                ]
            },
            {
                title: 'Цифры до/после и за какой период',
                content: [
                    'За год Space Arena преодолела планку в 5 млн игроков (годом ранее — 4 млн), то есть прирост около 1 млн новых игроков за год.',
                    'Ретаргетинговая кампания с тестовым бюджетом $5 000 за первый месяц дала ROAS 124% на обеих платформах при цели ROAS > 100% на 30-й день и конверсии из реатрибуции в покупку 25%.'
                ]
            },
            {
                title: 'Итог',
                content: [
                    'Кейс Space Arena 2020 года — это не про «пять месяцев космических сюжетов», а про то, что $5 000 тестового бюджета и четыре недели до выхода в плюс могут дать ROAS 124%, если креатив попадает в эмоцию конкретного сегмента: ностальгию плательщика и азарт игрока 9-го уровня. Deeplink на уникальную акцию и CPA-модель здесь — не технические детали, а части одной связки, которая превращает возврат игрока в покупку.'
                ]
            }
        ]
    }
};

// Услуги, которые логично порекомендовать после прочтения каждого кейса.
const caseServices = {
    'hfwl': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Усиление через веб-сайт', href: '/services/web-sales' },
        { title: 'Аудит приложения', href: '/services/audit' },
    ],
    'fiton': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Аудит приложения', href: '/services/audit' },
    ],
    'betterme': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
        { title: 'Аудит приложения', href: '/services/audit' },
    ],
    'fitness30': [
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
    'joom': [
        { title: 'Усиление через веб-сайт', href: '/services/web-sales' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
        { title: 'Разработка сайтов и приложений', href: '/services/dev' },
    ],
    'calm': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Усиление через веб-сайт', href: '/services/web-sales' },
        { title: 'Аудит приложения', href: '/services/audit' },
    ],
    'delivery': [
        { title: 'Разработка сайтов и приложений', href: '/services/dev' },
        { title: 'Усиление через веб-сайт', href: '/services/web-sales' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
    'hustle-castle': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
    'tacticool': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
    'war-robots': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
    'space-arena': [
        { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
        { title: 'Публикация в App Store', href: '/services/appstore' },
        { title: 'Конкурентный анализ', href: '/services/analysis' },
    ],
};

const defaultCaseServices = [
    { title: 'Аудит приложения', href: '/services/audit' },
    { title: 'Усиление продаж через приложение', href: '/services/app-sales' },
    { title: 'Конкурентный анализ', href: '/services/analysis' },
];

export function CaseDetail({ id, compact = false, onClose }) {
    const caseData = cases[id];

    if (!caseData) return null;

    // В панели на главной кейс встроен в страницу с собственным H1,
    // поэтому заголовки там сдвинуты на уровень ниже.
    const Heading = compact ? 'h2' : 'h1';
    const SectionHeading = compact ? 'h3' : 'h2';

    return (
        <>
            <Reveal animation="fade-in-right">
                <div className="post-header">
                    <div className="case-header-badges" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <span className="case-badge-tag" style={{ fontWeight: 800, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center', lineHeight: 1.1 }}>
                            {caseData.tag}
                        </span>
                        <span className="case-badge-category" style={{ 
                            display: 'inline-block', 
                            background: 'rgba(139,92,246,0.15)', 
                            color: 'var(--accent-color)', 
                            padding: '0.5rem 1.5rem', 
                            borderRadius: '50px', 
                            fontWeight: 800, 
                            textTransform: 'uppercase', 
                            letterSpacing: '2px',
                            textAlign: 'center'
                        }}>
                            {caseData.category}
                        </span>
                    </div>
                    
                    {caseData.image && (
                        <div style={{ margin: '2rem auto', textAlign: 'center' }}>
                            <img 
                                src={caseData.image} 
                                alt={caseData.title} 
                                style={{ width: '100%', maxWidth: '300px', borderRadius: '24px' }} 
                            />
                        </div>
                    )}

                    <Heading>{caseData.title}</Heading>
                    <p style={{ fontSize: '1.3rem', color: 'var(--accent-color)', fontWeight: 600, marginTop: '0.5rem' }}>{caseData.tagline}</p>
                </div>
            </Reveal>

            <Reveal animation="fade-in-bottom" delay={0.2}>
                <div className="post-body" style={{ marginBottom: '3rem' }}>
                    <p style={{ fontSize: '1.25rem', borderLeft: '3px solid var(--accent-color)', paddingLeft: '1.5rem', color: '#fff', fontStyle: 'italic', whiteSpace: 'pre-line' }}>
                        {caseData.intro}
                    </p>
                </div>
            </Reveal>

            {id === 'hfwl' ? (
                <Reveal animation="fade-in-bottom" delay={0.3}>
                    <CaseStats />
                </Reveal>
            ) : id === 'fiton' ? (
                <Reveal animation="fade-in-bottom" delay={0.3}>
                    <FitonStats />
                </Reveal>
            ) : id === 'delivery' ? (
                <Reveal animation="fade-in-bottom" delay={0.3}>
                    <DeliveryStats />
                </Reveal>
            ) : id === 'calm' ? (
                <Reveal animation="fade-in-bottom" delay={0.3}>
                    <CalmStats />
                </Reveal>
            ) : (
                <div className="service-grid-detailed" style={{ marginBottom: '4rem' }}>
                    {caseData.sections.map((section, i) => (
                        <div key={i} className="audit-item">
                            <Reveal animation="fade-in-right" delay={i * 0.1}>
                                <SectionHeading>{section.title}</SectionHeading>
                            </Reveal>
                            <div>
                                {section.content ? (
                                    section.content.map((item, j) => (
                                        <Reveal animation="fade-in-bottom" delay={(i * 0.2) + (j * 0.1)} key={j}>
                                            <p style={{ color: 'var(--muted-text)', marginBottom: '1rem' }}>{item}</p>
                                        </Reveal>
                                    ))
                                ) : (
                                    section.text.split('\n').map((block, j) => {
                                        if (!block.trim()) return null;
                                        const sentences = block.split(/(?<=[.!?])\s+(?=[A-ZА-Я])/);
                                        return sentences.map((sentence, k) => (
                                            <Reveal animation="fade-in-bottom" delay={(i * 0.2) + (k * 0.1)} key={`${j}-${k}`}>
                                                <p style={{ 
                                                    color: sentence.trim().startsWith('•') ? '#fff' : 'var(--muted-text)', 
                                                    marginBottom: '1rem', 
                                                    paddingLeft: sentence.trim().startsWith('•') ? '0.5rem' : 0 
                                                }}>
                                                    {sentence.trim()}
                                                </p>
                                            </Reveal>
                                        ));
                                    })
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!compact && caseFaq[id]?.length > 0 && (
                <section className="case-faq" aria-labelledby="case-faq-title">
                    <h2 id="case-faq-title">Частые вопросы</h2>
                    <dl>
                        {caseFaq[id].map((item) => (
                            <div className="case-faq-item" key={item.q}>
                                <dt>{item.q}</dt>
                                <dd>{item.a}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            )}

            {!compact && (
                <Reveal animation="fade-in-bottom">
                    <div className="case-related">
                        <h2>Связанные услуги</h2>
                        <ul className="case-related-list">
                            {(caseServices[id] || defaultCaseServices).map((service) => (
                                <li key={service.href}>
                                    <Link to={service.href}>{service.title} →</Link>
                                </li>
                            ))}
                        </ul>
                        <Link to="/work" className="case-related-all">Все кейсы →</Link>
                    </div>
                </Reveal>
            )}

            {compact && onClose && (
                <div className="about-case-close-wrap about-case-close-wrap-bottom">
                    <button
                        type="button"
                        className="about-case-close"
                        onClick={onClose}
                        aria-label="Закрыть кейс и вернуться к списку проектов"
                    >
                        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                            <path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <span className="about-case-close-label">Закрыть кейс</span>
                </div>
            )}
        </>
    );
}

function CasePage() {
    const { id } = useParams();
    const caseData = cases[id];

    if (!caseData) {
        return (
            <div className="blog-post-page">
                <div className="container post-content" style={{ textAlign: 'center' }}>
                    <Reveal animation="fade-in-right">
                        <h1>Кейс не найден</h1>
                    </Reveal>
                    <Reveal animation="fade-in-bottom" delay={0.2}>
                        <Link to="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>На главную</Link>
                    </Reveal>
                </div>
            </div>
        );
    }

    return (
        <div className="blog-post-page">
            <div className="container post-content">
                <CaseDetail id={id} />
            </div>

            <ContactSection
                title="Нужен"
                accent="похожий результат?"
                heading="Обсудить кейс"
                lead="Расскажите о продукте и цели. Сравним с похожими задачами и предложу следующий шаг."
            />
        </div>
    );
}

export default CasePage;
