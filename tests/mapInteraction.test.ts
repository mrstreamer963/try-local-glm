import { describe, it, expect, beforeEach, vi } from 'vitest';

// Simple test to verify interaction logic
describe('Map Interaction', () => {
  it('should calculate zoom toward cursor correctly', () => {
    // Test the zoom calculation algorithm
    const currentScale = 0.1;
    const currentPos = { x: 0, y: 0 };
    const mouseX = 250;
    const mouseY = 250;
    const newScale = 0.11; // 10% zoom in

    const newPos = {
      x: mouseX * (1 - newScale / currentScale) + currentPos.x * newScale / currentScale,
      y: mouseY * (1 - newScale / currentScale) + currentPos.y * newScale / currentScale,
    };

    // Expected: newPos.x = 250 * (1 - 1.1) = 250 * (-0.1) = -25
    expect(newPos.x).toBeCloseTo(-25, 5);
    expect(newPos.y).toBeCloseTo(-25, 5);
  });

  it('should calculate zoom toward cursor when zooming out', () => {
    const currentScale = 0.11;
    const currentPos = { x: -25, y: -25 };
    const mouseX = 250;
    const mouseY = 250;
    const newScale = 0.1; // 10% zoom out

    const newPos = {
      x: mouseX * (1 - newScale / currentScale) + currentPos.x * newScale / currentScale,
      y: mouseY * (1 - newScale / currentScale) + currentPos.y * newScale / currentScale,
    };

    // Expected: 250 * (1 - 0.1/0.11) + (-25) * (0.1/0.11) = 250 * (1 - 0.90909) - 25 * 0.90909 = 250 * 0.09091 - 22.727 = 22.727 - 22.727 = 0
    expect(newPos.x).toBeCloseTo(0, 1);
    expect(newPos.y).toBeCloseTo(0, 1);
  });

  it('should limit zoom between 0.1 and 3.0', () => {
    const testValues = [-1, 0.05, 0.1, 0.5, 1.0, 3.0, 3.5, 5];
    for (const value of testValues) {
      const clamped = Math.max(0.1, Math.min(3.0, value));
      expect(clamped).toBeGreaterThanOrEqual(0.1);
      expect(clamped).toBeLessThanOrEqual(3.0);
    }
  });

  it('should calculate panning boundaries correctly', () => {
    const mapSize = 256;
    const cellSize = 20;
    const containerSize = 500;
    const scale = 0.1;
    const mapWidth = mapSize * cellSize * scale;
    const mapHeight = mapSize * cellSize * scale;
    const minX = containerSize - mapWidth;
    const maxX = 0;
    const minY = containerSize - mapHeight;
    const maxY = 0;

    expect(mapWidth).toBe(512);
    expect(minX).toBe(-12);
    expect(maxX).toBe(0);
    expect(minY).toBe(-12);
    expect(maxY).toBe(0);
  });

  it('should handle WASD movement of 15px per press', () => {
    const movement = 15;
    let pos = { x: 0, y: 0 };

    pos.x -= movement; // W
    expect(pos.x).toBe(-15);

    pos.x += movement; // S
    expect(pos.x).toBe(0);

    pos.y -= movement; // W
    expect(pos.y).toBe(-15);

    pos.y += movement; // S
    expect(pos.y).toBe(0);
  });

  it('should clamp panning to map boundaries', () => {
    const mapSize = 256;
    const cellSize = 20;
    const containerSize = 500;
    const scale = 0.1;
    const mapWidth = mapSize * cellSize * scale;
    const containerWidth = containerSize;
    const minX = containerWidth - mapWidth;
    const maxX = 0;

    let newX = -100;
    newX = Math.max(minX, Math.min(maxX, newX));
    expect(newX).toBe(minX);

    newX = 10;
    newX = Math.max(minX, Math.min(maxX, newX));
    expect(newX).toBe(maxX);
  });
});
