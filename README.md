# 🎭 Regression & Visual Testing Framework / Playwright Docs
[![Playwright Tests](https://github.com/AlinaSagir/playwright-docs-regression/actions/workflows/playwright.yml/badge.svg)](https://github.com/AlinaSagir/playwright-docs-regression/actions/workflows/playwright.yml)

Набор автоматизированных тестов для портала документации [Playwright](https://playwright.dev/), построенный на базе **Playwright** и паттерна **Page Object Model (POM)**.

В проекте реализованы UI-тесты, работа с сетью и два подхода к регрессионному тестированию:
* **Структурный и функциональный регресс (2024 vs актуальная версия).** Сравнение HTML-разметки и атрибутов с архивным снимком 2024 года, проверка работоспособности ссылок из снимка (через контрактный мок `page.route`).
* **Визуальный регресс (Snapshot Testing).** Попиксельное сравнение эталонных скриншотов главной страницы в светлой и тёмной темах, с маскированием динамического счётчика звёзд GitHub.
* **Дополнительные проверки:** навигация с клавиатуры (Ctrl+K), мобильная эмуляция (Google Pixel 7), семантические локаторы, перехват сетевых запросов.

---
## ⚙ Стек и архитектурные решения

* **Фреймворк:** Playwright Test (JavaScript / ES Modules)
* **Архитектура:** Page Object Model (`pages/`) — вынесение локаторов и бизнес-методов страниц из тестовых сценариев.
* **Сетевой слой (page.route):** изоляция тестов от нестабильного внешнего сервиса (`web.archive.org`) через контрактное мокирование HTML (`route.fulfill`). Это защитило прогон от ошибок `429 Too Many Requests` и сократило время прогона с ~54 до ~**5** секунд (в 10 раз).
* **Визуальный регресс (`toHaveScreenshot`):** эталонные скриншоты в светлой и тёмной темах (`emulateMedia`) с маскированием динамического счётчика звёзд GitHub (mask: ['.gh-count']) и кросс-платформенным шаблоном путей (`snapshotPathTemplate`) для совместимости Windows и Linux CI.
* **CI/CD:** GitHub Actions workflow для автоматического прогона тестов при `push` и `pull_request` с сохранением HTML-отчёта в артефакты.

## 📁 Структура проекта

```text
playwright-docs-regression/
├── .github/workflows/
│   └── playwright.yml              # Конфигурация CI/CD (GitHub Actions)
├── assets/
│   └── report.png                  # Скриншот HTML-отчёта для README
├── pages/                          # Page Object классы страниц
│   ├── HomePage.js                 # Главная страница, шапка, переключатель темы
│   ├── DocsPage.js                 # Страница документации и вкладки языков кода
│   └── ArchivePage.js              # Исторический срез страницы (Wayback Machine)
├── tests/                          # Тестовые сценарии (Specs)
│   ├── visual.spec.js-snapshots/   # Эталонные PNG-снимки (Light / Dark + mask)
│   ├── home.spec.js                # Главная страница, навигация и переключение темы
│   ├── docs.spec.js                # Поиск с клавиатуры (Ctrl+K) и вкладки кода
│   ├── mobile.spec.js              # Адаптивная вёрстка на мобильном вьюпорте (Pixel 7)
│   ├── network.spec.js             # Перехват сетевых запросов и проверка ответов
│   ├── archive-diff.spec.js        # Сравнительный регресс: архив 2024 vs живой сайт
│   └── visual.spec.js              # Попиксельные визуальные тесты с маскированием
├── playwright.config.js            # Конфигурация браузеров, таймаутов и путей скриншотов
├── package.json                    # Зависимости и скрипты запуска
└── README.md                       # Документация проекта
```

---

## ✅ Покрытие тестами

## Часть 1. Живой сайт playwright.dev — функциональные и сетевые тесты

- **Главная страница и тема** (`home.spec.js`): переход по разделам, переключение темы, проверка `data-theme`.
- **Документация и клавиатура** (`docs.spec.js`): поиск по Control+K, переход в статью, переключение языков.
...

## Часть 2. Регрессионное тестирование

- **Структурный и функциональный регресс** (`archive-diff.spec.js`): сравнение с архивом 2024 года.
- **Визуальный регресс** (`visual.spec.js`): скриншоты + маскирование `.gh-count`.

---

## 🔌 Локальный запуск

1. **Клонируйте репозиторий и перейдите в папку проекта:**
   ```bash
   git clone https://github.com/AlinaSagir/playwright-docs-regression.git
   cd playwright-docs-regression
   ```

2. **Установите зависимости и браузеры Playwright:**
   ```bash
   npm install
   npx playwright install
   ```

3. **Запустите тесты:**
   * Все тесты в headless-режиме:
     ```bash
     npx playwright test
     ```
   * Запуск только в браузере Chromium:
     ```bash
     npx playwright test --project=chromium
     ```
   * Запуск в интерактивном UI-режиме:
     ```bash
     npx playwright test --ui
     ```

4. **Просмотр HTML-отчёта после прогона:**
   ```bash
   npx playwright show-report
   ```
---

## 📊 Пример отчёта (Playwright HTML Report)

![Playwright HTML Report](assets/report.png)

