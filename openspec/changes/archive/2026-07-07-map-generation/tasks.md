## 1. Setup

- [x] 1.1 Install simplex-noise or perlin-noise package
- [x] 1.2 Create directory structure: src/maps/, src/services/, src/utils/
- [x] 1.3 Configure TypeScript types for map and biomes

## 2. Map Generation

- [x] 2.1 Implement Perlin noise wrapper function
- [x] 2.2 Create biome threshold configuration (8 biomes)
- [x] 2.3 Generate 32x32 grid with noise values
- [x] 2.4 Map noise values to biomes based on thresholds
- [x] 2.5 Add seed support for reproducible maps
- [x] 2.6 Export map data structure

## 3. Collision System

- [x] 3.1 Define passability rules for each biome
- [x] 3.2 Generate collision grid based on biomes
- [x] 3.3 Implement collision query function
- [x] 3.4 Test collision detection for various cells

## 4. Pathfinding

- [x] 4.1 Implement A* algorithm for grid maps
- [x] 4.2 Integrate collision data into pathfinding
- [x] 4.3 Implement terrain cost weighting
- [x] 4.4 Test pathfinding between various points
- [x] 4.5 Optimize for 32x32 grid size

## 5. Visualization

- [x] 5.1 Define color palette for 8 biomes
- [x] 5.2 Extend HelloPixi.vue to render map grid
- [x] 5.3 Draw each cell as rectangle with biome color
- [x] 5.4 Add optional unit markers for path visualization
- [x] 5.5 Implement interactive controls (regenerate map, change seed)

## 6. Integration & Tests

- [x] 6.1 Integrate map generation with Vue component
- [x] 6.2 Write unit tests for map generation
- [x] 6.3 Write unit tests for collision system
- [x] 6.4 Write unit tests for pathfinding
- [x] 6.5 Create demo with example map and path
