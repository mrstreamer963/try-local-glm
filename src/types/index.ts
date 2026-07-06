export type Biome = 'deep_water' | 'water' | 'sand' | 'grass' | 'shrub' | 'forest' | 'mountain' | 'high_mountain';

export interface Cell {
  x: number;
  y: number;
  biome: Biome;
  elevation: number;
  passable: boolean;
}

export interface MapData {
  width: number;
  height: number;
  seed: number;
  grid: Cell[][];
}

export interface BiomeConfig {
  name: Biome;
  threshold: number;
  color: string;
  passable: boolean;
  terrainCost: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface PathResult {
  path: Point[];
  found: boolean;
}
