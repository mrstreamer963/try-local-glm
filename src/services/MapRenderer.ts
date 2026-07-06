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
  private mapSprite: PIXI.Graphics;
  private pathSprite: PIXI.Graphics;
  private mapData: MapData | null = null;
  private options: MapRendererOptions;

  constructor(app: PIXI.Application, containerWidth: number, containerHeight: number) {
    this.app = app;
    this.stage = app.stage;
    this.options = {
      mapSize: 32,
      cellSize: 20,
      containerWidth,
      containerHeight,
    };

    this.mapSprite = new PIXI.Graphics();
    this.pathSprite = new PIXI.Graphics();
    this.stage.addChild(this.mapSprite);
    this.stage.addChild(this.pathSprite);

    this.resize();
    this.generateRandomMap();
  }

  private resize() {
    const totalSize = this.options.mapSize * this.options.cellSize;
    this.mapSprite.clear();
    this.mapSprite.beginFill(0x222222);
    this.mapSprite.drawRect(0, 0, totalSize, totalSize);
    this.mapSprite.endFill();
    this.mapSprite.x = (this.options.containerWidth - totalSize) / 2;
    this.mapSprite.y = (this.options.containerHeight - totalSize) / 2;
    this.pathSprite.x = this.mapSprite.x;
    this.pathSprite.y = this.mapSprite.y;
  }

  public generateRandomMap(seed?: number) {
    const map = generateMap(seed ?? Date.now());
    this.mapData = map;
    this.renderMap(map);
    this.pathSprite.clear();
  }

  public generateMapWithSeed(seed: number) {
    if (this.mapData) {
      const map = generateMap(seed);
      this.mapData = map;
      this.renderMap(map);
      this.pathSprite.clear();
    }
  }

  private renderMap(map: MapData) {
    this.mapSprite.clear();
    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        const cell = map.grid[y][x];
        const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === cell.biome);
        const color = biomeConfig ? biomeConfig.color : 0x888888;
        const x1 = x * this.options.cellSize;
        const y1 = y * this.options.cellSize;
        this.mapSprite.beginFill(color);
        this.mapSprite.drawRect(x1, y1, this.options.cellSize, this.options.cellSize);
        this.mapSprite.endFill();
      }
    }
  }

  public renderPath(path: Point[]) {
    this.pathSprite.clear();
    if (!path || path.length === 0) return;

    this.pathSprite.beginFill(0xFF0000, 0.5);
    for (const point of path) {
      const x1 = point.x * this.options.cellSize;
      const y1 = point.y * this.options.cellSize;
      this.pathSprite.drawRect(x1, y1, this.options.cellSize, this.options.cellSize);
    }
    this.pathSprite.endFill();
    this.pathSprite.lineStyle(2, 0xFFFFFF, 0.8);
    for (let i = 0; i < path.length - 1; i++) {
      const p1 = path[i];
      const p2 = path[i + 1];
      this.pathSprite.moveTo(p1.x * this.options.cellSize + this.options.cellSize / 2, p1.y * this.options.cellSize + this.options.cellSize / 2);
      this.pathSprite.lineTo(p2.x * this.options.cellSize + this.options.cellSize / 2, p2.y * this.options.cellSize + this.options.cellSize / 2);
    }
    this.pathSprite.endFill();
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
