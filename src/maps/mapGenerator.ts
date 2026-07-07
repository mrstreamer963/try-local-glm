import { createNoise2D } from 'simplex-noise';
import type { MapData, BiomeConfig, Cell, Biome } from '../types';

export const MAP_SIZE = 256;
export const BIOME_THRESHOLDS: BiomeConfig[] = [
  { name: 'deep_water', threshold: 0.125, color: '#1E3A8A', passable: false, terrainCost: 3 },
  { name: 'water', threshold: 0.25, color: '#3B82F6', passable: false, terrainCost: 2 },
  { name: 'sand', threshold: 0.375, color: '#FCD34D', passable: true, terrainCost: 1 },
  { name: 'grass', threshold: 0.5, color: '#22C55E', passable: true, terrainCost: 1 },
  { name: 'shrub', threshold: 0.625, color: '#84CC16', passable: true, terrainCost: 1 },
  { name: 'forest', threshold: 0.75, color: '#15803D', passable: true, terrainCost: 1 },
  { name: 'mountain', threshold: 0.875, color: '#78716C', passable: true, terrainCost: 2 },
  { name: 'high_mountain', threshold: 1.0, color: '#F0F9FF', passable: true, terrainCost: 3 },
];

const NOISE_SCALE = 0.05;

function createSeededRandom(seed: number) {
  let state = seed;
  return function() {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function generateMap(seed: number = Math.random() * 1000): MapData {
   const noise2D = createNoise2D(createSeededRandom(seed));

  const grid: Cell[][] = [];

  for (let y = 0; y < MAP_SIZE; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < MAP_SIZE; x++) {
      const noiseValue = noise2D(x * NOISE_SCALE, y * NOISE_SCALE);
      const biome = getBiomeFromNoise(noiseValue);
      const cell: Cell = {
        x,
        y,
        biome,
        elevation: noiseValue,
        passable: getPassability(biome),
      };
      row.push(cell);
    }
    grid.push(row);
  }

  return {
    width: MAP_SIZE,
    height: MAP_SIZE,
    seed,
    grid,
  };
}

function getBiomeFromNoise(value: number): Biome {
  for (const biomeConfig of BIOME_THRESHOLDS) {
    if (value < biomeConfig.threshold) {
      return biomeConfig.name;
    }
  }
  return BIOME_THRESHOLDS[BIOME_THRESHOLDS.length - 1].name;
}

function getPassability(biome: Biome): boolean {
  const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === biome);
  return biomeConfig ? biomeConfig.passable : false;
}
