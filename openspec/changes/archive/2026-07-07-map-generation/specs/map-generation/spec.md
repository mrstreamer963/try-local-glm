## ADDED Requirements

### Requirement: Map generates 32x32 grid with 8 biomes
The system SHALL generate a map grid of 32x32 cells.

#### Scenario: Map dimensions
- **WHEN** map generation is requested
- **THEN** the grid is 32x32 cells

### Requirement: Biomes assigned based on Perlin noise
The system SHALL assign one of 8 biomes to each cell using Perlin noise.

#### Scenario: Biome distribution
- **WHEN** map is generated
- **THEN** each cell is assigned a biome: deep water, water, sand, grass, shrub, forest, mountain, high mountain

### Requirement: Biomes hierarchy by elevation
The system SHALL map noise values to biomes in a hierarchical manner.

#### Scenario: Biome thresholds
- **WHEN** noise value is below threshold1
- **THEN** cell is deep water
- **WHEN** noise value is between threshold1 and threshold2
- **THEN** cell is water
- **WHEN** noise value is between threshold2 and threshold3
- **THEN** cell is sand
- **WHEN** noise value is between threshold3 and threshold4
- **THEN** cell is grass
- **WHEN** noise value is between threshold4 and threshold5
- **THEN** cell is shrub
- **WHEN** noise value is between threshold5 and threshold6
- **THEN** cell is forest
- **WHEN** noise value is between threshold6 and threshold7
- **THEN** cell is mountain
- **WHEN** noise value is above threshold7
- **THEN** cell is high mountain

### Requirement: Perlin noise generation with seed
The system SHALL allow seeding for reproducible maps.

#### Scenario: Seeded generation
- **WHEN** a seed is provided
- **THEN** the same map is generated every time with that seed

### Requirement: Map rendered in PixiJS
The system SHALL display the generated map using PixiJS.

#### Scenario: Map visualization
- **WHEN** map is generated
- **THEN** it is rendered on screen with each biome represented visually
