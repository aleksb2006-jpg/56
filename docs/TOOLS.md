# Инструменты проекта

## Локальные инструменты

| Инструмент | Для чего нужен | Команда |
| --- | --- | --- |
| Slidev | Основной движок для Markdown/Vue-слайдов, режим докладчика и экспорт | `npm run slides` |
| Reveal.js | Интерактивные веб-презентации и переходы | `npm run reveal` |
| Marp | Быстрые слайды из Markdown | `npm run marp:html` |
| impress.js | Пространственная навигация и CSS-трансформации | `npm run impress` |
| PptxGenJS | Генерация редактируемого PowerPoint из кода | `npm run pptx:example` |
| Lucide Vue | Чёткие интерфейсные иконки | `@lucide/vue` |
| Iconify Vue | Доступ к множеству наборов иконок | `@iconify/vue` |

## Отдельные AI-инструменты

- Presenton запускается отдельным Docker-сервисом: `docker compose -f docker-compose.presenton.yml up -d`.
- AutoPPT устанавливается как Codex skill с помощью инструкции в `docs/OPTIONAL_AI_TOOLS.md`.

## Почему здесь несколько движков

Slidev — основной инструмент для обычного процесса создания презентаций. Reveal.js и impress.js подходят для веб-презентаций с интерактивностью и пространственной навигацией. Marp полезен для коротких Markdown-деков. PptxGenJS нужен, когда требуется именно редактируемый PowerPoint.

Это набор взаимодополняющих инструментов, а не попытка запускать несколько одинаковых редакторов одновременно.

## Локальный запуск

Требуется Node.js 22.22.0 или новее.

```bash
npm install
npm run dev
```

Экспорт Slidev через Chromium:

```bash
npx playwright install chromium
npm run slides:export
```

Подробности и AI-генераторы описаны в корневом README и `docs/OPTIONAL_AI_TOOLS.md`.
