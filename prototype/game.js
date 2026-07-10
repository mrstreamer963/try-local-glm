// Game State
const gameState = {
    squads: [],
    selectedSquad: null,
    baseResources: {
        fuel: 40,
        ammo: 120,
        materials: 12,
        food: 8
    },
    doctrines: {
        assault: {
            name: 'ASSAULT',
            description: 'Heavy armor, Grenades, AR ammo, Medkits',
            template: {
                weapon: 'Assault Rifle',
                armor: 'Heavy Armor',
                utility: ['Grenades', 'Medkits'],
                ammo: 120,
                weight: 45
            }
        },
        recon: {
            name: 'RECON',
            description: 'Light armor, Drone, Scanner, Silenced weapon',
            template: {
                weapon: 'Silenced SMG',
                armor: 'Light Armor',
                utility: ['Drone', 'Scanner'],
                ammo: 60,
                weight: 25
            }
        },
        salvage: {
            name: 'SALVAGE',
            description: 'Cargo packs, Cutting tools, Repair kits',
            template: {
                weapon: 'Shotgun',
                armor: 'Medium Armor',
                utility: ['Cargo Pack', 'Cutting Tools', 'Repair Kit'],
                ammo: 40,
                weight: 55
            }
        }
    },
    missions: [
        {
            id: 1,
            name: 'OPERATION CATAPULT',
            type: 'combat',
            description: 'Clear abandoned military outpost',
            difficulty: 'Medium',
            duration: '2h',
            squadSize: 4,
            rewards: {
                ammo: 80,
                materials: 5,
                credits: 1500
            },
            location: 'Sector 7',
            status: 'available',
            assignedSquad: null
        },
        {
            id: 2,
            name: 'SCAVENGE RUN',
            type: 'salvage',
            description: 'Retrieve parts from crashed drone',
            difficulty: 'Easy',
            duration: '1h',
            squadSize: 2,
            rewards: {
                materials: 8,
                batteries: 4,
                credits: 800
            },
            location: 'Crash Site Alpha',
            status: 'available',
            assignedSquad: null
        },
        {
            id: 3,
            name: 'RECON PATTERN',
            type: 'recon',
            description: 'Map underground tunnel network',
            difficulty: 'Hard',
            duration: '3h',
            squadSize: 3,
            rewards: {
                intel: 3,
                credits: 2000
            },
            location: 'Underground Network',
            status: 'available',
            assignedSquad: null
        },
        {
            id: 4,
            name: 'MEDICAL EVAC',
            type: 'rescue',
            description: 'Extract injured operator from hostile zone',
            difficulty: 'Medium',
            duration: '2h',
            squadSize: 3,
            rewards: {
                morale: 15,
                credits: 1200
            },
            location: 'Hostile Zone Beta',
            status: 'available',
            assignedSquad: null
        }
    ]
};

// Sample Units (Immortal Feline Operators)
const sampleUnits = [
    {
        id: 1,
        name: 'SPIDER',
        class: 'SNIPER',
        portrait: '🐱',
        health: 100,
        maxHealth: 100,
        stamina: 85,
        weapon: 'DMR Precision Rifle',
        armor: 'Stealth Cloak',
        utility: ['2x Batteries'],
        status: 'READY',
        lives: 3,
        cloneCount: 2,
        traits: ['Night Vision', 'Patient']
    },
    {
        id: 2,
        name: 'MEDIC',
        class: 'MEDIC',
        portrait: '🐈',
        health: 90,
        maxHealth: 90,
        stamina: 70,
        weapon: 'SMG',
        armor: 'Light Armor',
        utility: ['3x Medkits', '1x Battery'],
        status: 'READY',
        lives: 5,
        cloneCount: 1,
        traits: ['Healing Touch', 'Calm Under Pressure']
    },
    {
        id: 3,
        name: 'WRENCH',
        class: 'ENGINEER',
        portrait: '🐈‍⬛',
        health: 75,
        maxHealth: 75,
        stamina: 60,
        weapon: 'Shotgun',
        armor: 'Medium Armor',
        utility: ['Toolkit', 'Repair Drone'],
        status: 'REPAIRING',
        lives: 2,
        cloneCount: 4,
        traits: ['Mechanical Genius', 'Gear Head']
    },
    {
        id: 4,
        name: 'RAVEN',
        class: 'SCOUT',
        portrait: '🦁',
        health: 100,
        maxHealth: 100,
        stamina: 95,
        weapon: 'Silenced Pistol',
        armor: 'Light Armor',
        utility: ['Recon Drone', 'Scanner'],
        status: 'READY',
        lives: 4,
        cloneCount: 1,
        traits: ['Fast Runner', 'Silent Steps']
    },
    {
        id: 5,
        name: 'TANK',
        class: 'HEAVY',
        portrait: '🐯',
        health: 110,
        maxHealth: 110,
        stamina: 50,
        weapon: 'Machine Gun',
        armor: 'Heavy Plate',
        utility: ['Ammo Belt', 'Shield Generator'],
        status: 'READY',
        lives: 1,
        cloneCount: 6,
        traits: ['Bullet Sponge', 'Overweight']
    },
    {
        id: 6,
        name: 'GHOST',
        class: 'SPECIALIST',
        portrait: '🐱',
        health: 80,
        maxHealth: 80,
        stamina: 75,
        weapon: 'EMP Rifle',
        armor: 'Tech Armor',
        utility: ['Hacking Device', 'Signal Jammer'],
        status: 'STANDBY',
        lives: 3,
        cloneCount: 3,
        traits: ['Tech Savvy', 'Glitch']
    }
];

// Initialize sample squads
function initializeSquads() {
    const squads = [
        {
            id: 'kobra-1',
            name: 'KOBRA-1',
            doctrine: 'assault',
            units: [sampleUnits[0], sampleUnits[1], sampleUnits[2]],
            sharedInventory: {
                ammo: 120,
                fuel: 40,
                materials: 12,
                food: 8,
                medkits: 4,
                batteries: 2
            },
            readiness: 84,
            status: 'STANDBY'
        },
        {
            id: 'mule-2',
            name: 'MULE-2',
            doctrine: 'salvage',
            units: [sampleUnits[3], sampleUnits[4]],
            sharedInventory: {
                ammo: 40,
                fuel: 20,
                materials: 5,
                food: 4,
                cuttingTools: 2,
                repairKits: 1
            },
            readiness: 67,
            status: 'ON MISSION'
        },
        {
            id: 'ghost-3',
            name: 'GHOST-3',
            doctrine: 'recon',
            units: [sampleUnits[5]],
            sharedInventory: {
                ammo: 60,
                fuel: 15,
                materials: 3,
                food: 3,
                drones: 1
            },
            readiness: 92,
            status: 'RETURNING'
        }
    ];

    gameState.squads = squads;
    gameState.selectedSquad = squads[0];
}

// Calculate readiness
function calculateReadiness(squad) {
    let readiness = 100;

    // Unit health factor
    const totalHealth = squad.units.reduce((sum, unit) => sum + (unit.health / unit.maxHealth), 0);
    const avgHealth = totalHealth / squad.units.length;
    readiness *= avgHealth;

    // Doctrine match
    if (squad.doctrine) {
        const doctrine = gameState.doctrines[squad.doctrine];
        const template = doctrine.template;
        
        // Check if units are properly equipped
        const equippedUnits = squad.units.filter(unit => 
            unit.weapon && unit.armor
        ).length;
        
        readiness *= (equippedUnits / squad.units.length);
    }

    // Shared inventory factor
    const inventory = squad.sharedInventory;
    const hasAmmo = inventory.ammo >= 50;
    const hasFuel = inventory.fuel >= 10;
    const hasFood = inventory.food >= 3;
    
    let inventoryScore = 0;
    if (hasAmmo) inventoryScore += 1;
    if (hasFuel) inventoryScore += 1;
    if (hasFood) inventoryScore += 1;
    
    readiness *= (inventoryScore / 3);

    return Math.round(readiness);
}

// Status mapping for CSS classes
const statusClassMap = {
    'STANDBY': 'standby',
    'READY': 'ready',
    'ON MISSION': 'mission',
    'RETURNING': 'returning',
    'INJURED': 'injured',
    'RECRUITING': 'standby'
};

// Render squad list
function renderSquadList() {
    const container = document.getElementById('squad-list');
    container.innerHTML = '';

    gameState.squads.forEach(squad => {
        const item = document.createElement('div');
        item.className = `squad-item ${squad.id === gameState.selectedSquad?.id ? 'active' : ''}`;
        item.onclick = () => selectSquad(squad);

        const statusClass = statusClassMap[squad.status] || 'standby';

        item.innerHTML = `
            <div class="squad-status">
                <span class="status-dot ${statusClass}"></span>
                <span class="squad-status-text ${statusClass}">${squad.status}</span>
            </div>
            <div class="squad-meta-line">
                <div class="squad-name">${squad.name}</div>
                <div class="squad-unit-count">${squad.units.length} UNITS</div>
            </div>
            <div class="squad-readiness">READINESS: ${squad.readiness}%</div>
        `;

        container.appendChild(item);
    });
}

// Render squad detail
function renderSquadDetail(squad) {
    if (!squad) {
        document.getElementById('squad-name').textContent = 'Select a Squad';
        document.getElementById('readiness-value').textContent = '0%';
        document.getElementById('units-grid').innerHTML = '';
        document.getElementById('inventory-items').innerHTML = '';
        return;
    }

    document.getElementById('squad-name').textContent = squad.name;
    document.getElementById('readiness-value').textContent = `${squad.readiness}%`;

    // Update readiness color
    const readinessValue = document.getElementById('readiness-value');
    if (squad.readiness >= 75) {
        readinessValue.style.color = 'var(--readiness-high)';
    } else if (squad.readiness >= 50) {
        readinessValue.style.color = 'var(--readiness-mid)';
    } else {
        readinessValue.style.color = 'var(--readiness-low)';
    }

    // Update doctrine select
    const doctrineSelect = document.getElementById('doctrine-select');
    doctrineSelect.value = squad.doctrine || '';

    // Render units
    const unitsGrid = document.getElementById('units-grid');
    unitsGrid.innerHTML = '';

    squad.units.forEach(unit => {
        const card = createUnitCard(unit);
        unitsGrid.appendChild(card);
    });

    // Render shared inventory
    renderInventory(squad.sharedInventory);

    updateStatus(`Squad ${squad.name} - ${squad.status}. Doctrine: ${squad.doctrine ? gameState.doctrines[squad.doctrine].name : 'NONE'}`);
}

// Create unit card
function createUnitCard(unit) {
    const card = document.createElement('div');
    card.className = 'unit-card';

    const healthPercent = (unit.health / unit.maxHealth) * 100;
    let healthClass = 'health';
    if (healthPercent < 30) healthClass = 'health critical';
    else if (healthPercent < 60) healthClass = 'health warning';

    const maxLives = unit.lives + unit.cloneCount + 1;
    const livesPercent = ((unit.lives + 1) / maxLives) * 100;

    card.innerHTML = `
        <div class="unit-header">
            <div class="unit-name">${unit.name}</div>
            <div class="unit-class">${unit.class}</div>
        </div>
        <div class="unit-portrait">${unit.portrait}</div>
        <div class="unit-stats">
            <div class="stat-bar-container">
                <div class="stat-bar-label">
                    <span>HEALTH</span>
                    <span class="stat-value">${unit.health}/${unit.maxHealth}</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-fill ${healthClass}" style="width: ${healthPercent}%"></div>
                </div>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar-label">
                    <span>STAMINA</span>
                    <span class="stat-value">${unit.stamina}%</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-fill stamina" style="width: ${unit.stamina}%"></div>
                </div>
            </div>
            <div class="stat-bar-container">
                <div class="stat-bar-label">
                    <span>LIVES</span>
                    <span class="stat-value">${unit.lives} active | ${unit.cloneCount} clones</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-bar-fill lives" style="width: ${livesPercent}%"></div>
                </div>
            </div>
        </div>
        ${unit.traits && unit.traits.length > 0 ? `
        <div class="unit-traits">
            ${unit.traits.map(t => `<span class="trait">${t}</span>`).join('')}
        </div>
        ` : ''}
        <div class="unit-equipment">
            <div class="equipment-item">
                <span class="equipment-icon">
                    ${unit.class === 'SNIPER' ? '🎯' : unit.class === 'MEDIC' ? '💉' : unit.class === 'ENGINEER' ? '🔧' : unit.class === 'SCOUT' ? '🔭' : unit.class === 'HEAVY' ? '⚙️' : '⚡'}
                </span>
                <span class="equipment-name">${unit.weapon}</span>
                <span class="equipment-type">WEAPON</span>
            </div>
            <div class="equipment-item">
                <span class="equipment-icon">🛡️</span>
                <span class="equipment-name">${unit.armor}</span>
                <span class="equipment-type">ARMOR</span>
            </div>
            ${unit.utility.map(item => `
                <div class="equipment-item">
                    <span class="equipment-icon">📦</span>
                    <span class="equipment-name">${item}</span>
                    <span class="equipment-type">UTL</span>
                </div>
            `).join('')}
        </div>
    `;

    return card;
}

// Render inventory
function renderInventory(inventory) {
    const container = document.getElementById('inventory-items');
    container.innerHTML = '';

    const items = [
        { key: 'ammo', icon: '🔫', name: 'AMMUNITION' },
        { key: 'fuel', icon: '⛽', name: 'FUEL' },
        { key: 'materials', icon: '🔧', name: 'MATERIALS' },
        { key: 'food', icon: '🍖', name: 'FOOD' },
        { key: 'medkits', icon: '🩹', name: 'MEDKITS' },
        { key: 'batteries', icon: '🔋', name: 'BATTERIES' },
        { key: 'cuttingTools', icon: '✂️', name: 'CUTTING TOOLS' },
        { key: 'repairKits', icon: '🔩', name: 'REPAIR KITS' },
        { key: 'drones', icon: '🛸', name: 'DRONES' }
    ];

    items.forEach(item => {
        if (inventory[item.key] !== undefined) {
            const el = document.createElement('div');
            el.className = 'inventory-item';
            el.innerHTML = `
                <div class="inventory-icon">${item.icon}</div>
                <div class="inventory-info">
                    <div class="inventory-name">${item.name}</div>
                    <div class="inventory-quantity">${inventory[item.key]} units</div>
                </div>
            `;
            container.appendChild(el);
        }
    });
}

// Select squad
function selectSquad(squad) {
    gameState.selectedSquad = squad;
    renderSquadList();
    renderSquadDetail(squad);
}

// Update status message
function updateStatus(message) {
    document.getElementById('status-message').textContent = message;
}

// Resupply squad
function resupplySquad() {
    if (!gameState.selectedSquad) return;

    const squad = gameState.selectedSquad;
    const doctrine = gameState.doctrines[squad.doctrine];

    if (!doctrine) {
        updateStatus('ERROR: No doctrine assigned. Please select a doctrine first.');
        return;
    }

    updateStatus(`Resupplying ${squad.name}...`);

    setTimeout(() => {
        // Apply doctrine template
        squad.sharedInventory.ammo = doctrine.template.ammo;
        squad.sharedInventory.fuel = Math.max(squad.sharedInventory.fuel, 30);
        squad.sharedInventory.food = Math.max(squad.sharedInventory.food, 6);

        // Add utility items if missing
        doctrine.template.utility.forEach(item => {
            const key = item.toLowerCase().replace(/\s+/g, '');
            if (!squad.sharedInventory[key]) {
                squad.sharedInventory[key] = 1;
            }
        });

        // Mark all units as ready
        squad.units.forEach(unit => {
            unit.status = 'READY';
        });

        // Recalculate readiness
        squad.readiness = calculateReadiness(squad);

        renderSquadDetail(squad);
        renderSquadList();

        updateStatus(`SUCCESS: ${squad.name} resupplied to ${doctrine.name} template. Readiness: ${squad.readiness}%`);
    }, 1000);
}

// Create new squad
function createSquad() {
    const id = `squad-${Date.now()}`;
    const name = `NEW-SQUAD-${gameState.squads.length + 1}`;

    const newSquad = {
        id,
        name,
        doctrine: null,
        units: [],
        sharedInventory: {
            ammo: 0,
            fuel: 0,
            materials: 0,
            food: 0
        },
        readiness: 0,
        status: 'RECRUITING'
    };

    gameState.squads.push(newSquad);
    selectSquad(newSquad);
    updateStatus(`New squad ${name} created. Add units and assign a doctrine.`);
}

// Event listeners
document.getElementById('doctrine-select').addEventListener('change', (e) => {
    if (!gameState.selectedSquad) return;

    const doctrine = e.target.value;
    gameState.selectedSquad.doctrine = doctrine || null;

    if (doctrine) {
        const doc = gameState.doctrines[doctrine];
        updateStatus(`Doctrine changed to ${doc.name}. Click RESUPPLY to apply template.`);
    }

    if (gameState.selectedSquad) {
        gameState.selectedSquad.readiness = calculateReadiness(gameState.selectedSquad);
        renderSquadDetail(gameState.selectedSquad);
        renderSquadList();
    }
});

document.getElementById('resupply-btn').addEventListener('click', resupplySquad);
document.getElementById('create-squad-btn').addEventListener('click', createSquad);

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        
        // Update active tab
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show corresponding content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
        });
        document.getElementById(`tab-${tabName}`).style.display = 'block';
        
        // Render missions if missions tab is active
        if (tabName === 'missions' && gameState.selectedSquad) {
            renderMissions();
        }
    });
});

// Mission functions
function renderMissions() {
    const container = document.getElementById('missions-list');
    container.innerHTML = '';

    if (!gameState.selectedSquad) return;

    const availableMissions = gameState.missions.filter(m => 
        m.status === 'available' && m.squadSize <= gameState.selectedSquad.units.length
    );

    if (availableMissions.length === 0) {
        container.innerHTML = '<div class="no-missions">No suitable missions available for this squad.</div>';
        return;
    }

    availableMissions.forEach(mission => {
        const card = createMissionCard(mission);
        container.appendChild(card);
    });
}

function createMissionCard(mission) {
    const card = document.createElement('div');
    card.className = 'mission-card';

    const rewardTags = Object.entries(mission.rewards).map(([key, value]) => {
        const names = {
            ammo: '🔫 Ammo',
            materials: '🔧 Materials',
            credits: '💰 Credits',
            intel: '📊 Intel',
            batteries: '🔋 Batteries',
            morale: '💪 Morale'
        };
        return `<span class="reward-tag">${names[key] || key}: ${value}</span>`;
    }).join('');

    card.innerHTML = `
        <div class="mission-header">
            <div class="mission-name">${mission.name}</div>
            <div class="mission-type ${mission.type}">${mission.type.toUpperCase()}</div>
        </div>
        <div class="mission-info">
            <div class="mission-info-item">
                <span class="mission-info-label">DESCRIPTION</span>
                <span class="mission-info-value">${mission.description}</span>
            </div>
            <div class="mission-info-item">
                <span class="mission-info-label">DIFFICULTY</span>
                <span class="mission-info-value">${mission.difficulty}</span>
            </div>
            <div class="mission-info-item">
                <span class="mission-info-label">DURATION</span>
                <span class="mission-info-value">${mission.duration}</span>
            </div>
            <div class="mission-info-item">
                <span class="mission-info-label">LOCATION</span>
                <span class="mission-info-value">${mission.location}</span>
            </div>
        </div>
        <div class="mission-rewards">
            ${rewardTags}
        </div>
        <div class="mission-actions">
            <button class="btn-accept" onclick="acceptMission(${mission.id})">ACCEPT MISSION</button>
            <button class="btn-reject" onclick="declineMission(${mission.id})">DECLINE</button>
        </div>
    `;

    return card;
}

function acceptMission(missionId) {
    if (!gameState.selectedSquad) return;

    const mission = gameState.missions.find(m => m.id === missionId);
    if (!mission) return;

    mission.status = 'in-progress';
    mission.assignedSquad = gameState.selectedSquad.id;
    gameState.selectedSquad.status = 'ON MISSION';

    updateStatus(`Mission ${mission.name} assigned to ${gameState.selectedSquad.name}. Duration: ${mission.duration}`);
    renderMissions();
    renderSquadList();
}

function declineMission(missionId) {
    updateStatus('Mission declined.');
}

// Override renderSquadDetail to also render missions when on missions tab
const originalRenderSquadDetail = renderSquadDetail;
renderSquadDetail = function(squad) {
    originalRenderSquadDetail(squad);
    
    // Check if missions tab is active
    const activeTab = document.querySelector('.tab.active');
    if (activeTab && activeTab.dataset.tab === 'missions') {
        renderMissions();
    }
};

// Initialize game
function init() {
    initializeSquads();
    renderSquadList();
    renderSquadDetail(gameState.selectedSquad);
    updateStatus('Welcome, Commander. Select a squad to begin.');
}

// Start the game
init();
