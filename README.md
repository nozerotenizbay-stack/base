# base

Базовый шаблон репозитория: лицензия, `.gitignore`, `.editorconfig`, правила для AI-агентов и минимальный CI.

## Что внутри

```
.
├── .github/workflows/ci.yml   проверка при каждом push
├── scripts/check.js           проверка обязательных файлов и JSON
├── AGENTS.md                  правила для AI-агентов (OpenCode и др.)
├── CONTRIBUTING.md            как вносить изменения
├── LICENSE                    MIT
├── package.json
└── README.md
```

## Как использовать

**Вариант 1 — скопировать файлы** в свой проект:

```powershell
Copy-Item .gitignore,.gitattributes,.editorconfig,LICENSE -Destination ..\my-project\
```

**Вариант 2 — использовать как шаблон GitHub.** Откройте репозиторий → **Settings** → отметьте **Template repository**, затем при создании нового репозитория выбирайте `base` как шаблон.

**Вариант 3 — клонировать и начать с чистого листа:**

```powershell
git clone https://github.com/nozerotenizbay-stack/base.git my-project
cd my-project
Remove-Item .git -Recurse -Force
git init
```

## Проверка

```powershell
npm run check
```

Скрипт убеждается, что обязательные файлы на месте и JSON парсится. Этот же скрипт запускает CI на GitHub.

## Лицензия

MIT — см. [LICENSE](LICENSE).
