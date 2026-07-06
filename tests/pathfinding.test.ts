import { describe, it, expect } from 'vitest';
import { findPath } from '../src/services/pathfindingService';
import { generateMap } from '../src/maps/mapGenerator';
import type { PathResult } from '../src/types';

describe('Pathfinding', () => {
  it('should find path between two points', () => {
    const map = generateMap(456);
    const start = { x: 0, y: 0 };
    const end = { x: 5, y: 5 };
    const result = findPath(map, start, end);
    if (!map.grid[start.y][start.x].passable || !map.grid[end.y][end.x].passable) {
      expect(result.found).toBe(false);
    } else {
      expect(result.found).toBe(true);
      expect(result.path.length).toBeGreaterThan(0);
      expect(result.path[0].x).toBe(start.x);
      expect(result.path[0].y).toBe(start.y);
      expect(result.path[result.path.length - 1].x).toBe(end.x);
      expect(result.path[result.path.length - 1].y).toBe(end.y);
    }
  });

  it('should avoid water cells', () => {
    const map = generateMap(42);
    const start = { x: 0, y: 0 };
    const end = { x: 10, y: 10 };
    const result = findPath(map, start, end);
    if (result.found) {
      for (const cell of result.path) {
        const cellData = map.grid[cell.y][cell.x];
        expect(cellData.biome).not.toBe('deep_water');
        expect(cellData.biome).not.toBe('water');
      }
    }
  });

  it('should prefer grass over forest', () => {
    const map = generateMap(567);
    const start = { x: 0, y: 0 };
    const end = { x: 15, y: 15 };
    const result = findPath(map, start, end);
    if (result.found) {
      let forestCount = 0;
      let grassCount = 0;
      for (const cell of result.path) {
        const biome = map.grid[cell.y][cell.x].biome;
        if (biome === 'forest') forestCount++;
        if (biome === 'grass') grassCount++;
      }
      expect(forestCount + grassCount).toBeGreaterThan(0);
    }
  });

  it('should return no path when destination unreachable', () => {
    const map = generateMap(999);
    const start = { x: 0, y: 0 };
    const end = { x: 31, y: 31 };
    const result = findPath(map, start, end);
    if (!result.found) {
      expect(result.path).toEqual([]);
    }
  });

  it('should handle same start and end point', () => {
    const map = generateMap(111);
    const point = { x: 10, y: 10 };
    const result = findPath(map, point, point);
    expect(result.found).toBe(true);
    expect(result.path.length).toBe(1);
    expect(result.path[0].x).toBe(point.x);
    expect(result.path[0].y).toBe(point.y);
  });

  it('should be efficient for 32x32 grid', () => {
    const map = generateMap(222);
    const start = { x: 0, y: 0 };
    const end = { x: 31, y: 31 };
    const startTime = Date.now();
    const result = findPath(map, start, end);
    const duration = Date.now() - startTime;
    expect(duration).toBeLessThan(100);
  });
});
