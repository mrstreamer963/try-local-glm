# AGENTS.md — vite-vue-pixi-template

## Поведение сессии

* общайся на русском
* если нужен поиск — НЕ ИЩИ ЗА ПРЕДЕЛАМИ ПРОЕКТА
* если нужен поиск — НЕ ИЩИ В node_modules

## Ключевые факты

* Этап разработки: **активная**, меняй код смело — ацваринг не нужен.
* Протокол OpenSpec в `openspec/`. Для новых изменений — `npx openspec-new` (или `openspec-apply-change`/`openspec-propose` навыки opencode).

## Команды

```
npm run dev        # dev-сервер (vite, 0.0.0.0:3000)
npm run build      # vite build + vue-tsc typecheck (строгая типизация!)
npm run test       # vitest run
```

⚠️ `npm run build` **всегда** запускает `vue-tsc` перед `vite build` — т.е. typecheck нужен.

## Архитектура

```
src/
├── main.ts                     # createApp(App).mount('#app')
├── App.vue                     # <HelloPixi /> через flex-контейнер
├── types/index.ts              # Cell, MapData, BiomeConfig, Point, PathResult
├── maps/mapGenerator.ts        # MAP_SIZE=256, 8 биомов, LFSR seeded-random, NOISE_SCALE=0.05
├── services/
│   ├── MapRenderer.ts          # Canvas2D → PIXI.Texture → PIXI.Sprite (texture-atlas подход)
│   ├── collisionService.ts     # isPassable(biome), checkCollision(), getCollisionGrid()
│   └── pathfindingService.ts   # A* Manhattan, terrain cost, 4 направления (без диагоналей)
├── components/
│   ├── HelloPixi.vue           # Основной UI (WASD + drag + zoom toward cursor)
│   └── DemoMap.vue             # Демо (500×500, seed=42)
└── styles/global.css           # fullscreen, no-scrollbar
```

## PixiJS-специфика

* Рендер карты: рисуется на Canvas2D → `PIXI.Texture.from(canvas)` → `PIXI.Sprite` (не спрайтовый атлас!).
* Путь рисуется отдельным `PIXI.Graphics` через `Path2D` (красные квадраты + белые линии).
* Хуки: `app.destroy()` в `onUnmounted`, `ResizeObserver` для адаптивного ресайза.
* Зум: `wheel` event с focus-on-cursor (scale toward point под курсором), clamp [0.1, 3.0].
* Пан: WASD с `requestAnimationFrame`, drag (mousedown/moveup).

## OpenSpec

Спецификации хранятся в `openspec/specs/`. Изменения — в `openspec/changes/`.

## Ловушки

* **НЕ** использовать Math.random() — только seeded LFSR (`state * 16807 % 2147483647`).
* MapRenderer — не Vue-компонент, а чистый класс, управляется снаружи.
* Была несоответствие типов: Биом "high_water" не описан в mapping.txt но используется в стиле CSS.
* Pathfinding по horizontal/vertical диагонали не возвращает путь.
* Логика рендеринга: Заметка о потенциальной потере проходимости.
