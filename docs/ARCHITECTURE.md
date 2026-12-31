# Архитектура Buttons & Blows

## Технологии
| Что | Чем | Почему |
|---|---|---|
| Игровое поле | Canvas 2D | быстро на Android, без библиотек |
| Интерфейс | HTML + CSS | удобные кнопки и списки |
| Логика | JavaScript (ES-модули), без сборки | проще запускать и менять |
| Сохранение | localStorage с версией и резервной копией | офлайн-этапы |
| Сервер (этап 8–10) | предлагается Supabase (есть бесплатный тариф) или свой Node.js + PostgreSQL | решение за автором |
| APK | Capacitor поверх тех же файлов | код не переписывается |
| Реклама | в APK AdMob, в вебе рекламная сеть для игр | выбрать на этапе 7 |

## Правила архитектуры
- `core/` не знает про экран; `game/` — правила; `ui/` — только отображение.
- Модули общаются через шину событий, числа баланса лежат в `config.js`.
- Валюту, переводы, торговлю, рейтинги, турниры и розыгрыши считает только сервер.
  Данные на телефоне подделываются, поэтому клиенту в этом доверять нельзя.
- При смене формата сохранения повышается `version` и пишется миграция.

## Файлы
Есть сейчас:

    index.html  package.json  README.md
    css/base.css  css/game.css
    js/main.js  js/config.js
    js/core/{events,state,storage}.js
    js/game/{stream,scene,face,tool}.js
    js/ui/{hud,journal,format}.js
    tests/core.test.js
    docs/ARCHITECTURE.md

Появятся по этапам (пустых заглушек заранее не создаём):

| Этап | Файлы |
|---|---|
| 2 Прыщи и инструменты | game/{pimples,extraction,tools,particles}.js, data/{pimples,tools}.js |
| 3 Стримы и зрители | game/{viewers,events-live}.js, ui/chat.js |
| 4 Подписчики и донаты | game/{subscribers,donations}.js |
| 5 Энергия и уровни | game/{energy,progression}.js |
| 6 Персонажи и магазин | game/{characters,inventory}.js, data/characters.js, ui/shop.js |
| 7 Экономика и реклама | game/{wallet,ads,quests}.js |
| 8 Социальная система | net/{api,auth,social,trade}.js, server/ |
| 9 Соревнования | net/{leaderboards,tournaments,raffles}.js, ui/ranking.js |
| 10 Сервер и сохранение | net/sync.js, core/migrations.js, server/ |
| 11 Тесты и релиз | manifest.json, sw.js, assets/, android/ (Capacitor) |

Задания и достижения (раздел 15) в списке этапов ТЗ не названы; предлагаю делать их на этапе 7.
