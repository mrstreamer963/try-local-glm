## ADDED Requirements

### Requirement: Pathfinding algorithm A*
The system SHALL use A* algorithm to find paths between two points.

#### Scenario: Path found successfully
- **WHEN** pathfinding is requested from point A to point B
- **THEN** algorithm returns a valid path if one exists

### Requirement: Path avoids non-passable cells
The system SHALL not generate paths through non-passable cells.

#### Scenario: Path avoids water
- **WHEN** path is calculated
- **THEN** no cell in path is deep water or water

### Requirement: Path considers terrain cost
The system SHALL factor in different movement costs for different biomes.

#### Scenario: Terrain cost affects path
- **WHEN** path is calculated
- **THEN** path chooses lower-cost terrain when available (e.g., grass preferred over forest)

### Requirement: Path returns ordered list of cells
The system SHALL return a list of cells from start to end.

#### Scenario: Path structure
- **WHEN** path is returned
- **THEN** it is an ordered list of coordinates from start to end

### Requirement: Pathfinding with collision data
The system SHALL use collision data to verify passability during pathfinding.

#### Scenario: Path validation
- **WHEN** path is generated
- **THEN** each cell in path passes collision check
