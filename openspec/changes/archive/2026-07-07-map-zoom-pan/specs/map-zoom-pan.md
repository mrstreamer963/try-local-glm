## ADDED Requirements

### Requirement: User can zoom map with mouse wheel
The system SHALL allow the user to zoom the map using the mouse wheel.

#### Scenario: Zoom in with mouse wheel
- **WHEN** user rolls mouse wheel forward
- **THEN** map zooms in by 10% (scale factor 1.1)

#### Scenario: Zoom out with mouse wheel
- **WHEN** user rolls mouse wheel backward
- **THEN** map zooms out by 10% (scale factor 0.9)

#### Scenario: Zoom limit minimum
- **WHEN** zoom level reaches 0.1
- **THEN** further zoom out is prevented

#### Scenario: Zoom limit maximum
- **WHEN** zoom level reaches 3.0
- **THEN** further zoom in is prevented

#### Scenario: Zoom in cursor point
- **WHEN** user uses mouse wheel while hovering over map
- **THEN** map zooms relative to cursor position, not center

### Requirement: User can pan map with WASD keys
The system SHALL allow the user to pan the map using WASD keys.

#### Scenario: Pan up with W key
- **WHEN** user presses W key while map container is focused
- **THEN** map moves up by 15 pixels

#### Scenario: Pan left with A key
- **WHEN** user presses A key while map container is focused
- **THEN** map moves left by 15 pixels

#### Scenario: Pan down with S key
- **WHEN** user presses S key while map container is focused
- **THEN** map moves down by 15 pixels

#### Scenario: Pan right with D key
- **WHEN** user presses D key while map container is focused
- **THEN** map moves right by 15 pixels

#### Scenario: Pan boundary constraint
- **WHEN** user attempts to pan beyond map edges
- **THEN** map movement is limited to keep at least part of map visible

### Requirement: Map size increased to 256x256
The system SHALL generate maps with 256x256 cells instead of 32x32.

#### Scenario: Generate 256x256 map
- **WHEN** map generation is requested
- **THEN** map grid contains 256 rows and 256 columns
