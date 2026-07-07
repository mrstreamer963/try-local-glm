import * as PIXI from 'pixi.js';
import { generateMap, BIOME_THRESHOLDS } from '../maps/mapGenerator';
import type { MapData, Point } from '../types';
import { findPath } from './pathfindingService';

interface MapRendererOptions {
  mapSize: number;
  cellSize: number;
  containerWidth: number;
  containerHeight: number;
}

export class MapRenderer {
    private app: PIXI.Application;
    private stage: PIXI.Container;
    private mapSprite: PIXI.Sprite;  // Используем Sprite вместо Graphics
    private pathSprite: PIXI.Graphics;
    private mapData: MapData | null = null;
    private options: MapRendererOptions;
    private scale: number = 0.1;
    private position: {x: number, y: number} = {x: 0, y: 0};
    private pathLinePoints: Point[] = [];

    constructor(app: PIXI.Application, containerWidth: number, containerHeight: number) {
      this.app = app;
      this.stage = app.stage;
      this.options = {
        mapSize: 256,
        cellSize: 20,
        containerWidth,
        containerHeight,
      };

      // Создаем canvas для генерации текстуры карты
      const canvas = document.createElement('canvas');
      canvas.width = this.options.mapSize * this.options.cellSize;
      canvas.height = this.options.mapSize * this.options.cellSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context not available');

      // Генерируем карту и рисуем её на canvas
      const map = generateMap(Date.now());
      this.renderMapToCanvas(map, canvas);

      // Создаем текстуру и спрайт из canvas
      const texture = PIXI.Texture.from(canvas);
      this.mapSprite = PIXI.Sprite.from(texture);
      
      this.pathSprite = new PIXI.Graphics();
      this.stage.addChild(this.mapSprite);
      this.stage.addChild(this.pathSprite);

      this.resize();
      this.generateRandomMap();
    }

    private renderMapToCanvas(map: MapData, canvas: HTMLCanvasElement) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const totalSize = this.options.mapSize * this.options.cellSize;
      
      // Фон - темный
      ctx.fillStyle = '#222222';
      ctx.fillRect(0, 0, totalSize, totalSize);

      // Рисуем клетки карты
      for (let y = 0; y < map.height; y++) {
        for (let x = 0; x < map.width; x++) {
          const cell = map.grid[y][x];
          const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === cell.biome);
          const color = biomeConfig ? biomeConfig.color : '#888888';
          
          ctx.fillStyle = color;
          const x1 = x * this.options.cellSize;
          const y1 = y * this.options.cellSize;
          ctx.fillRect(x1, y1, this.options.cellSize, this.options.cellSize);
        }
      }
    }

    public resize() {
      const totalSize = this.options.mapSize * this.options.cellSize;
      
      // Вычисляем масштаб, чтобы карта вписывалась в контейнер
      const scaleW = this.options.containerWidth / totalSize;
      const scaleH = this.options.containerHeight / totalSize;
      this.scale = Math.min(scaleW, scaleH, 1.0);

      // Центрируем карту
      const centeredX = (this.options.containerWidth - totalSize * this.scale) / 2;
      const centeredY = (this.options.containerHeight - totalSize * this.scale) / 2;

      this.mapSprite.scale.set(this.scale);
      this.mapSprite.position.set(centeredX + this.position.x, centeredY + this.position.y);

      // Path sprite should follow map sprite position
      this.pathSprite.scale.set(this.scale);
      this.pathSprite.position.set(centeredX + this.position.x, centeredY + this.position.y);
    }

    public generateRandomMap(seed?: number) {
      const map = generateMap(seed ?? Date.now());
      this.mapData = map;
      this.renderMap(map);
      this.pathSprite.clear();
      this.pathLinePoints = [];
    }

    public generateMapWithSeed(seed: number) {
      if (this.mapData) {
        const map = generateMap(seed);
        this.mapData = map;
        this.renderMap(map);
        this.pathSprite.clear();
        this.pathLinePoints = [];
      }
    }

    private renderMap(map: MapData) {
      // Перерисовываем canvas с новой картой
      const canvas = document.createElement('canvas');
      canvas.width = this.options.mapSize * this.options.cellSize;
      canvas.height = this.options.mapSize * this.options.cellSize;
      this.renderMapToCanvas(map, canvas);
      
      // Обновляем текстуру и спрайт
      this.mapSprite.texture = PIXI.Texture.from(canvas);
      this.mapSprite.width = canvas.width;
      this.mapSprite.height = canvas.height;
    }

    public renderPath(path: Point[]) {
      this.pathLinePoints = path;
      this.pathSprite.clear();
      if (!path || path.length === 0) return;

      // Рисуем красные квадраты с помощью одного draw call (через Path2D)
      const pathData = new Path2D();
      for (const point of path) {
        const x1 = point.x * this.options.cellSize;
        const y1 = point.y * this.options.cellSize;
        pathData.rect(x1, y1, this.options.cellSize, this.options.cellSize);
      }
      this.pathSprite.path(pathData, { fill: new PIXI.Color(0xFF0000, 0.5) });
      
      // Рисуем линию пути
      if (path.length > 1) {
        this.pathSprite.moveTo(path[0].x * this.options.cellSize + this.options.cellSize / 2, path[0].y * this.options.cellSize + this.options.cellSize / 2);
        for (let i = 1; i < path.length; i++) {
          this.pathSprite.lineTo(path[i].x * this.options.cellSize + this.options.cellSize / 2, path[i].y * this.options.cellSize + this.options.cellSize / 2);
        }
        this.pathSprite.lineStyle({ width: 2, color: 0xFFFFFF, alpha: 0.8 });
      }
    }

    public updateMapAndPath(seed: number) {
      if (!this.mapData) return;
      const map = generateMap(seed);
      this.mapData = map;
      this.renderMap(map);

      const start = { x: 0, y: 0 };
      const end = { x: map.width - 1, y: map.height - 1 };
      const result = findPath(map, start, end);
      this.renderPath(result.path);
    }

    public setScale(newScale: number) {
      this.scale = Math.max(0.1, Math.min(3.0, newScale));
      this.mapSprite.scale.set(this.scale);
      this.pathSprite.scale.set(this.scale);
    }

    public getScale(): number {
      return this.scale;
    }

    public setPan(x: number, y: number) {
      this.position.x = x;
      this.position.y = y;
      this.mapSprite.position.set(x, y);
      this.pathSprite.position.set(x, y);
    }

    public getPosition(): {x: number, y: number} {
      return {x: this.position.x, y: this.position.y};
    }

    public setSeed(seed: number) {
      if (this.mapData) {
        this.generateMapWithSeed(seed);
        const start = { x: 0, y: 0 };
        const end = { x: this.mapData.width - 1, y: this.mapData.height - 1 };
        const result = findPath(this.mapData, start, end);
        this.renderPath(result.path);
      }
    }
  }
