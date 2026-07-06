import { describe, it, expect } from 'vitest';
import { checkCollision, isPassable, getCollisionGrid } from '../src/services/collisionService';
import { generateMap } from '../src/maps/mapGenerator';
import type { MapData } from '../src/types';

describe('Collision System', () => {
  it('should return false for deep water', () => {
    const map = generateMap(123);
    const cell = map.grid[0][0];
    expect(cell.biome).toBe('deep_water');
    expect(cell.passable).toBe(false);
  });

  it('should return true for sand', () => {
    const map = generateMap(123);
    for (const row of map.grid) {
      for (const cell of row) {
        if (cell.biome === 'sand') {
          expect(cell.passable).toBe(true);
        }
      }
    }
  });

  it('should return true for grass and forest', () => {
    const map = generateMap(123);
    for (const row of map.grid) {
      for (const cell of row) {
        if (cell.biome === 'grass' || cell.biome === 'forest') {
          expect(cell.passable).toBe(true);
        }
      }
    }
  });

  it('should return false for water', () => {
    const map = generateMap(123);
    for (const row of map.grid) {
      for (const cell of row) {
        if (cell.biome === 'water') {
          expect(cell.passable).toBe(false);
        }
      }
    }
  });

  it('should handle out-of-bounds coordinates', () => {
    const map = generateMap(123);
    expect(checkCollision(map, { x: -1, y: 0 })).toBe(false);
    expect(checkCollision(map, { x: 0, y: -1 })).toBe(false);
    expect(checkCollision(map, { x: 32, y: 0 })).toBe(false);
    expect(checkCollision(map, { x: 0, y: 32 })).toBe(false);
  });

  it('should generate collision grid correctly', () => {
    const map = generateMap(42);
    const collisionGrid = getCollisionGrid(map);
    expect(collisionGrid.length).toBe(32);
    expect(collisionGrid[0].length).toBe(32);
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        expect(collisionGrid[y][x]).toBe(map.grid[y][x].passable);
      }
    }
  });
});
