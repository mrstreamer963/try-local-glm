import type { MapData, Point, PathResult } from '../types';
import { BIOME_THRESHOLDS } from '../maps/mapGenerator';

export function findPath(map: MapData, start: Point, end: Point): PathResult {
  if (start.x < 0 || start.x >= map.width || start.y < 0 || start.y >= map.height ||
      end.x < 0 || end.x >= map.width || end.y < 0 || end.y >= map.height) {
    return { path: [], found: false };
  }

  if (!map.grid[start.y][start.x].passable || !map.grid[end.y][end.x].passable) {
    return { path: [], found: false };
  }

  if (start.x === end.x && start.y === end.y) {
    return { path: [start], found: true };
  }

  const openSet: Array<{ x: number; y: number; g: number; f: number }> = [];
  const closedSet = new Set<string>();
  const cameFrom = new Map<string, string>();

  const startKey = `${start.x},${start.y}`;
  const endKey = `${end.x},${end.y}`;

  openSet.push({ x: start.x, y: start.y, g: 0, f: heuristic(start, end) });
  cameFrom.set(startKey, '');

  while (openSet.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < openSet.length; i++) {
      if (openSet[i].f < openSet[bestIdx].f) {
        bestIdx = i;
      }
    }

    const current = openSet[bestIdx];
    const currentKey = `${current.x},${current.y}`;

    if (currentKey === endKey) {
      const path: Point[] = [];
      let key = endKey;
      while (key) {
        const [x, y] = key.split(',').map(Number);
        path.push({ x, y });
        if (key === startKey) break;
        key = cameFrom.get(key) || '';
      }
      path.reverse();
      return { path, found: true };
    }

    openSet.splice(bestIdx, 1);
    closedSet.add(currentKey);

    const neighbors = getNeighbors(current, map);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`;

      if (closedSet.has(neighborKey)) {
        continue;
      }

      const terrainCost = getTerrainCost(map.grid[neighbor.y][neighbor.x].biome);
      const tentativeG = current.g + terrainCost;

      const existingIdx = openSet.findIndex(cell => cell.x === neighbor.x && cell.y === neighbor.y);

      if (existingIdx === -1) {
        openSet.push({ x: neighbor.x, y: neighbor.y, g: tentativeG, f: tentativeG + heuristic(neighbor, end) });
        cameFrom.set(neighborKey, currentKey);
      } else if (tentativeG < openSet[existingIdx].g) {
        openSet[existingIdx] = { x: neighbor.x, y: neighbor.y, g: tentativeG, f: tentativeG + heuristic(neighbor, end) };
        cameFrom.set(neighborKey, currentKey);
      }
    }
  }

  return { path: [], found: false };
}

function heuristic(a: Point, b: Point): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function getNeighbors(cell: Point, map: MapData): Point[] {
  const neighbors: Point[] = [];
  const directions = [
    { x: 0, y: 1 },
    { x: 0, y: -1 },
    { x: 1, y: 0 },
    { x: -1, y: 0 },
  ];

  for (const dir of directions) {
    const nx = cell.x + dir.x;
    const ny = cell.y + dir.y;
    if (nx >= 0 && nx < map.width && ny >= 0 && ny < map.height) {
      if (map.grid[ny][nx].passable) {
        neighbors.push({ x: nx, y: ny });
      }
    }
  }

  return neighbors;
}

function getTerrainCost(biome: string): number {
  const biomeConfig = BIOME_THRESHOLDS.find(b => b.name === biome);
  return biomeConfig ? biomeConfig.terrainCost : 1;
}
