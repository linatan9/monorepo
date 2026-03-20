# Platform Demo (monorepo)

Тестовый монорепо по документу [ORGANIZATION_CURRENT_AND_CHOICES.md](../docs/ORGANIZATION_CURRENT_AND_CHOICES.md): shell, два приложения (borrower, underwriter), пакеты контрактов и общий код. Текущие проекты (sbl-application, sbl-kit и др.) не изменяются.

## Структура

- **apps/shell** — только верхний уровень роутов: `/`, `/config`, `/borrower/*`, `/underwriter/*`. Подроуты не задаёт; для `/borrower/*` и `/underwriter/*` монтирует приложения из apps/borrower и apps/underwriter.
- **apps/borrower** — все подроуты заёмщика (Dashboard, Apply, Loans, Application status и т.д.) объявлены здесь; экспортирует `BorrowerApp`. Можно запускать отдельно на порту 5001.
- **apps/underwriter** — все подроуты андеррайтера (Queue, Cases, Reports, Assignments) объявлены здесь; экспортирует `UnderwriterApp`. Можно запускать отдельно на порту 5002.
- **packages/** — shell-config, tenant-config, auth, api-client, shared-utils, observability, tokens, ui, icons, patterns (упрощённая копия структуры sbl-kit/origen-kit: те же имена пакетов, минимальный набор компонентов).
- **sbl-kit/** — копия репозитория sbl-kit (положите вручную при необходимости: `cp -r ../sbl-kit .`), для сравнения и референса; приложения demo её не используют, используют packages/*.

## Запуск

```bash
cd platform-demo
pnpm install
pnpm dev:shell
```

Откроется shell на http://localhost:5000: Home, Config (смена tenant), Borrower, Underwriter. В Config можно переключать tenant (Demo Bank / Credit Union One) — текст и атрибут `data-theme` в приложениях меняются.

Отдельно приложения:

```bash
pnpm dev:borrower   # http://localhost:5001
pnpm dev:underwriter # http://localhost:5002
```

## Вариации по конфигу

- Конфиг (tenant, роуты, статусы) живёт **только в shell**. Отдельные приложения (borrower, underwriter) не имеют доступа к конфигам — shell при монтировании прокидывает им готовый срез конфига через props (`BorrowerAppConfig`, `UnderwriterAppConfig` из shell-config).
- На странице **Config** выбирается tenant; shell пересчитывает конфиги и передаёт их в приложения при рендере.
- После смены tenant обновляются: бейдж в шапке, текст на Home/Borrower/Underwriter, цветовая полоска у карточек (bank = slate, credit-union = indigo) и бейдж темы рядом с заголовком.
- Манифест приложений задаётся в коде shell (`manifest`); в реальной схеме он приходит с бэкенда.

## Стили (Tailwind)

В apps (shell, borrower, underwriter) подключён Tailwind; `content` в `tailwind.config.js` включает пакет `packages/ui`, чтобы классы кнопок и карточек из кита применялись. После `pnpm install` кнопки и карточки отображаются с нормальным видом.

## Сборка пакетов

Пакеты собирать не обязательно для `dev`: Vite в apps резолвит исходники через alias. Для production-сборки:

```bash
pnpm build
```
