## ADDED Requirements

### Requirement: Collision detection for map cells
The system SHALL provide collision data for each map cell.

#### Scenario: Cell collision query
- **WHEN** collision check is requested for a cell
- **THEN** system returns whether the cell is passable

### Requirement: Passability rules for biomes
The system SHALL define which biomes are passable and which are not.

#### Scenario: Deep water is not passable
- **WHEN** cell is deep water
- **THEN** collision result is NOT passable

#### Scenario: Water is not passable
- **WHEN** cell is water
- **THEN** collision result is NOT passable

#### Scenario: All other biomes are passable
- **WHEN** cell is sand, grass, shrub, forest, mountain, or high mountain
- **THEN** collision result is passable

### Requirement: Collision grid accessible by units
The system SHALL provide collision data to units for pathfinding.

#### Scenario: Unit movement check
- **WHEN** unit attempts to move to a cell
- **THEN** unit cannot move into non-passable cell
