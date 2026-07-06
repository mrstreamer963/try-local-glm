import type { MapData, Point } from '../types';
import { BIOME_THRESHOLDS } from '../maps/mapGenerator';

export function checkCollision(map: MapData, point: Point): boolean {
  if (point.x < 0 || point.x >= map.width || point.y < 0 || point.y >= map.height) {
    return false;
  }

  const cell = map.grid[point.y][point.x];
  return cell.passable;
}

export function isPassable(biome: string): boolean {
  const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === biome);
  return biomeConfig ? biomeConfig.passable : false;
}

export function getCollisionGrid(map: MapData): boolean[][] {
  const collisionGrid: boolean[][] = [];

  for (let y = 0; y < map.height; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < map.width; x++) {
      row.push(map.grid[y][x].passable);
    }
    collisionGrid.push(row);
  }

  return collisionGrid;
}
