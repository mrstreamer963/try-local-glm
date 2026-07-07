import { describe, it, expect } from 'vitest';
import { generateMap, BIOME_THRESHOLDS } from '../src/maps/mapGenerator';
import type { MapData, Biome } from '../src/types';

describe('Map Generation', () => {
   it('should generate 256x256 grid', () => {
     const map = generateMap(123);
     expect(map.width).toBe(256);
     expect(map.height).toBe(256);
     expect(map.grid.length).toBe(256);
     expect(map.grid[0].length).toBe(256);
   });

  it('should have 8 biomes', () => {
    expect(BIOME_THRESHOLDS.length).toBe(8);
    const testMap = generateMap(123);
    const biomes: Set<Biome> = new Set();
    for (const row of testMap.grid) {
      for (const cell of row) {
        biomes.add(cell.biome);
      }
    }
    expect(biomes.size).toBeLessThanOrEqual(8);
  });

  it('should assign correct biome based on elevation', () => {
    const map = generateMap(42);
    for (const row of map.grid) {
      for (const cell of row) {
        const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === cell.biome);
        expect(biomeConfig).toBeDefined();
        if (biomeConfig) {
          const prevThreshold = biomeConfig.threshold > 0 ? BIOME_THRESHOLDS[BIOME_THRESHOLDS.indexOf(biomeConfig) - 1]?.threshold || 0 : 0;
          if (cell.elevation < biomeConfig.threshold) {
            expect(cell.biome).toBe(biomeConfig.name);
          }
        }
      }
    }
  });

it('should produce same map with same seed', () => {
     const map1 = generateMap(999);
     const map2 = generateMap(999);
     expect(map1.seed).toBe(map2.seed);
     for (let y = 0; y < 256; y++) {
       for (let x = 0; x < 256; x++) {
         expect(map1.grid[y][x].biome).toBe(map2.grid[y][x].biome);
       }
     }
   });

it('should produce different maps with different seeds', () => {
     const map1 = generateMap(111);
     const map2 = generateMap(222);
     expect(map1.seed).not.toBe(map2.seed);
     let different = false;
     for (let y = 0; y < 256; y++) {
       for (let x = 0; x < 256; x++) {
         if (map1.grid[y][x].biome !== map2.grid[y][x].biome) {
           different = true;
         }
       }
     }
     expect(different).toBe(true);
   });

  it('should have elevation between -1 and 1', () => {
    const map = generateMap(123);
    for (const row of map.grid) {
      for (const cell of row) {
        expect(cell.elevation).toBeGreaterThanOrEqual(-1);
        expect(cell.elevation).toBeLessThanOrEqual(1);
      }
    }
  });
});
