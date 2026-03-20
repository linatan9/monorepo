# Локальные «релизы» UI (симуляция версий)

Borrower и Underwriter подключают `@platform-demo/ui` через `file:` к разным версиям:

- **borrower** → `file:../../packages/ui-releases/0.0.1`
- **underwriter** → `file:../../packages/ui-releases/0.0.2`

Чтобы заполнить папки `0.0.1` и `0.0.2` собранным кодом, из корня монорепо выполните:

```bash
pnpm run ui:release-local
```

Скрипт соберёт `packages/ui` и скопирует артефакты в обе версии. После этого `pnpm install` в приложениях подтянет нужную версию.

Для одной версии: `node scripts/publish-ui-local.js 0.0.1`
