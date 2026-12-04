# Разработка Anime Pets

## Разработка

Нужны Node.js **22.12+**, pnpm **10.32.1**, VS Code **1.96+**. Зависимости устанавливаются из корня монорепозитория и фиксируются в общем `pnpm-lock.yaml`. Команды ниже выполняются из `apps/anime-vscode`.

```sh
pnpm install
pnpm build
```

Откройте этот каталог в VS Code и нажмите **F5**, выбрав **Run Anime Pets**. Задача перед запуском соберёт обе части расширения. В Extension Development Host выполните одну из команд Anime Pets.

```sh
pnpm watch             # Пересборка Extension Host и Webview при изменениях
pnpm dev               # Отдельный браузерный preview интерфейса
pnpm typecheck
pnpm lint
pnpm format
pnpm format:check
pnpm test              # Движок, протокол сохранения, целостность ассетов
pnpm check             # TypeScript, ESLint, unit tests, production build
pnpm test:ui           # Chrome: production Webview с CSP, drag, persistence, pause
pnpm test:native-ui    # Настоящий VS Code: кнопки Explorer без hover, добавление и окружение
pnpm test:extension    # Настоящий VS Code: activation, panel, sidebar, title commands
pnpm package           # Проверки, сборка и VSIX без node_modules
```

`pnpm test:ui` использует установленный Google Chrome. Для другого браузера измените `launchOptions.channel` в `playwright.config.ts`. `test:extension` по умолчанию использует `/Applications/Visual Studio Code.app/Contents/MacOS/Code`; на другой системе задайте `VSCODE_EXECUTABLE` — путь к исполняемому файлу VS Code. Smoke-тест запускает отдельный временный профиль, не изменяя рабочие настройки и расширения пользователя.

Браузерный preview показывает сцену и использует localStorage вместо Extension Host. Нативные меню выбора доступны при запуске расширения в VS Code. При `pnpm watch` после изменений кода Extension Host перезапустите отладку, после изменений Webview переоткройте сцену. Вызов `pnpm build` выполняется автоматически перед упаковкой.

## Структура и решения

```text
src/extension/    VS Code API, Webview CSP, сохранение
src/shared/       Zod-схемы, типизированный протокол, загрузка каталога
src/engine/       Чистая функция шага, радость по нажатию и геометрия сцены
src/client/       React UI, useSurface, useScene, CSS-анимации
assets/           Готовые игровые ресурсы и декларативный catalog.json
test-results/     Временные проверки и превью, не хранящиеся в Git
scripts/          Сборка, локальный preview и Extension Host smoke-тест
```

Перед разработкой изучен [paseo-pets](https://github.com/siberiacancode/paseo-pets/tree/c3f5d512282dd661075a1475ca13aeb443fa83bc), ревизия `c3f5d512282dd661075a1475ca13aeb443fa83bc`. Проект создан с нуля. Сохранены простые решения референса: отдельный движок шага, таблицы состояний и параметров, каталог ресурсов, React hooks и отдельная геометрия сцены. React Native, Paseo stores/API и TanStack Query не требуются DOM Webview и не включены. Обмен сообщениями, видимость и состояние реализованы средствами [VS Code Webview API](https://code.visualstudio.com/api/extension-guides/webview).

Референс показывает GIF через Animated.Image. Здесь используются предоставленные горизонтальные PNG-полосы с CSS `steps`: это исправляет видимый дефект композиции GIF сна и позволяет точно останавливать кадры. Подробнее — ASSETS.md. Движение работает через `@siberiacancode/reactuse/useRaf` с ограничением обновлений до 30 Гц и delta time; DOM transforms обновляются через refs без React-render на каждом шаге. Задержка одного шага ограничена 100 мс, чтобы исключить скачок после паузы. Только один цикл на сцену, без таймеров на каждого персонажа.

Состояние и входящие сообщения валидируются Zod с ограничениями состава и идентификаторов каталога. Изменения двух Webview сериализуются в Extension Host и рассылаются только после успешного сохранения. CSP запрещает сеть, eval, внешние шрифты и скрипты без nonce. Inline styles разрешены для динамических координат. `localResourceRoots` ограничен каталогами сборки Webview и ассетов. Подписки освобождаются при завершении расширения, ResizeObserver и animation frame — при размонтировании сцены.

## Добавление персонажа

Для генерации или правки используйте проектный скилл `.agents/skills/anime-pet-maker/`: укажите имя персонажа или нужное изменение. Скилл берёт стиль из своего эталона и работает с существующими игровыми ассетами. Архив исходников и отдельный проектный JSON-конфиг не нужны.

1. Поместите готовые прозрачные PNG-полосы, GIF и превью в `assets/characters/<id>/`.
2. Добавьте запись в `assets/catalog.json → characters`: уникальные `id`, `name`, `preview`, `frameWidth`, `frameHeight`, `footY`.
3. Опишите пять `animations`: `idle`, `walk`, `run`, `sleep`, `happy`. Для каждой нужны относительные `spriteSheet`, `gif`, `frames`, `fps`, `loop`. Полоса горизонтальная, ширина равна `frameWidth × frames`.
4. Укажите `behavior.speed`, веса состояний `weights`, `holdMin`/`holdMax`.
5. Укажите происхождение ресурсов в ASSETS.md. Выполните `pnpm check`, проверьте все анимации в сцене. `node scripts/preview-art.mjs <id>` сохраняет временные сравнения в `test-results/art-preview/`.

Меню получает персонажей из каталога, изменения движка и UI не требуются.

## Добавление окружения

Поместите готовый PNG в `assets/backgrounds/`. Добавьте запись в `assets/catalog.json → backgrounds`: уникальные `id`, `name`, `image`, исходные `width` и `height`, `groundY` — координата поверхности от верхнего края оригинала. Изображение масштабируется пропорционально с обрезкой по краям, поверхность вычисляется в той же системе координат. В очень широких сценах высота земли ограничивается 40% панели, изображение сдвигается вместе с поверхностью. Новое окружение автоматически появляется в нативном меню выбора; движок менять не нужно.
