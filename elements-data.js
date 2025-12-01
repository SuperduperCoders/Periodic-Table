// Default melting and boiling points for elements without data
const defaultPhaseData = {
    // Add default data for common elements
    9: { meltingPoint: 53.48, boilingPoint: 85.03 }, // Fluorine
    10: { meltingPoint: 24.56, boilingPoint: 27.07 }, // Neon
    11: { meltingPoint: 370.87, boilingPoint: 1156 }, // Sodium
    12: { meltingPoint: 923, boilingPoint: 1363 }, // Magnesium
    13: { meltingPoint: 933.47, boilingPoint: 2792 }, // Aluminum
    14: { meltingPoint: 1687, boilingPoint: 3538 }, // Silicon
    15: { meltingPoint: 317.3, boilingPoint: 553.7 }, // Phosphorus
    16: { meltingPoint: 388.36, boilingPoint: 717.87 }, // Sulfur
    17: { meltingPoint: 171.6, boilingPoint: 239.11 }, // Chlorine
    18: { meltingPoint: 83.8, boilingPoint: 87.3 }, // Argon
    19: { meltingPoint: 336.53, boilingPoint: 1032 }, // Potassium
    20: { meltingPoint: 1115, boilingPoint: 1757 }, // Calcium
    29: { meltingPoint: 1357.77, boilingPoint: 2835 }, // Copper
    47: { meltingPoint: 1234.93, boilingPoint: 2435 }, // Silver
    82: { meltingPoint: 600.61, boilingPoint: 2022 }, // Lead
    92: { meltingPoint: 1405.3, boilingPoint: 4404 }, // Uranium
};

// Function to get element data with defaults
function getElementWithDefaults(element) {
    // Create a copy to avoid mutating the original
    const elementCopy = { ...element };
    
    if (!elementCopy.meltingPoint && defaultPhaseData[elementCopy.number]) {
        elementCopy.meltingPoint = defaultPhaseData[elementCopy.number].meltingPoint;
        elementCopy.boilingPoint = defaultPhaseData[elementCopy.number].boilingPoint;
    } else if (!elementCopy.meltingPoint) {
        // Provide category-based defaults if no specific data
        const categoryDefaults = {
            'alkali-metal': { meltingPoint: 400, boilingPoint: 1200 },
            'alkaline-earth': { meltingPoint: 1000, boilingPoint: 1800 },
            'transition-metal': { meltingPoint: 1800, boilingPoint: 3200 },
            'post-transition': { meltingPoint: 600, boilingPoint: 2000 },
            'metalloid': { meltingPoint: 1200, boilingPoint: 2500 },
            'nonmetal': { meltingPoint: 200, boilingPoint: 400 },
            'halogen': { meltingPoint: 150, boilingPoint: 300 },
            'noble-gas': { meltingPoint: 60, boilingPoint: 90 },
            'lanthanide': { meltingPoint: 1500, boilingPoint: 3000 },
            'actinide': { meltingPoint: 1400, boilingPoint: 4000 }
        };
        
        const defaults = categoryDefaults[elementCopy.category] || { meltingPoint: 298, boilingPoint: 373 };
        elementCopy.meltingPoint = defaults.meltingPoint;
        elementCopy.boilingPoint = defaults.boilingPoint;
    }
    return elementCopy;
}

const elementsData = [
    {
        number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, category: 'nonmetal', phase: 'Gas',
        position: { period: 1, group: 1 },
        meltingPoint: 14.01, // K
        boilingPoint: 20.28, // K
        standardState: 'Gas',
        electronConfiguration: '1s¹',
        oxidationStates: '-1, +1',
        electronegativity: 2.20,
        atomicRadius: '120 pm',
        ionizationEnergy: '13.598 eV',
        density: '0.00008988 g/cm³',
        yearDiscovered: 1766,
        funFacts: [
            'Most abundant element in the universe (75% of normal matter)',
            'Named from Greek meaning "water-former"',
            'Can exist as a metal under extreme pressure',
            'Lightest element on the periodic table'
        ],
        uses: [
            'Rocket fuel when combined with oxygen',
            'Production of ammonia for fertilizers',
            'Fuel cells for clean energy',
            'Hydrogenation of oils in food industry'
        ]
    },
    {
        number: 2, symbol: 'He', name: 'Helium', mass: 4.003, category: 'noble-gas', phase: 'Gas',
        position: { period: 1, group: 18 },
        meltingPoint: 0.95, // K (at 25 atm pressure)
        boilingPoint: 4.22, // K
        standardState: 'Gas',
        electronConfiguration: '1s²',
        oxidationStates: '0',
        electronegativity: '-',
        atomicRadius: '140 pm',
        ionizationEnergy: '24.587 eV',
        density: '0.0001785 g/cm³',
        yearDiscovered: 1868,
        funFacts: [
            'Second most abundant element in the universe',
            'Never goes solid at normal pressure',
            'Makes your voice squeaky when inhaled',
            'Discovered in the sun before on Earth'
        ],
        uses: [
            'Party balloons and weather balloons',
            'Cooling superconducting magnets in MRI machines',
            'Diving gas mixtures for deep sea diving',
            'Leak detection in vacuum systems'
        ]
    },
    {
        number: 3, symbol: 'Li', name: 'Lithium', mass: 6.94, category: 'alkali-metal', phase: 'Solid',
        position: { period: 2, group: 1 },
        meltingPoint: 453.7, // K
        boilingPoint: 1603, // K
        standardState: 'Solid',
        electronConfiguration: '[He] 2s¹',
        oxidationStates: '+1',
        electronegativity: 0.98,
        atomicRadius: '182 pm',
        ionizationEnergy: '5.392 eV',
        density: '0.534 g/cm³',
        yearDiscovered: 1817,
        funFacts: [
            'Lightest metal and lightest solid element',
            'Soft enough to cut with a knife',
            'Burns with a bright red flame',
            'Can float on water while reacting with it'
        ],
        uses: [
            'Rechargeable batteries for phones and cars',
            'Treatment of bipolar disorder',
            'Glass and ceramics manufacturing',
            'Grease for high-temperature applications'
        ]
    },
    {
        number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012, category: 'alkaline-earth', phase: 'Solid',
        position: { period: 2, group: 2 },
        meltingPoint: 1560, // K
        boilingPoint: 2742, // K
        funFacts: [
            'One of the rarest elements in the universe',
            'Transparent to X-rays',
            'Extremely toxic if inhaled as dust',
            'Six times stronger than steel when alloyed'
        ],
        uses: [
            'X-ray windows in medical equipment',
            'Aerospace and defense applications',
            'Nuclear reactor components',
            'High-end audio speakers'
        ]
    },
    {
        number: 5, symbol: 'B', name: 'Boron', mass: 10.81, category: 'metalloid', phase: 'Solid',
        position: { period: 2, group: 13 },
        meltingPoint: 2349, // K
        boilingPoint: 4200, // K
        funFacts: [
            'Essential nutrient for plants',
            'Harder than diamond in some forms',
            'Burns with a green flame',
            'Forms more compounds than any element except carbon'
        ],
        uses: [
            'Borosilicate glass (Pyrex)',
            'Agricultural fertilizers',
            'Nuclear reactor control rods',
            'Bulletproof vests and armor'
        ]
    },
    {
        number: 6, symbol: 'C', name: 'Carbon', mass: 12.01, category: 'nonmetal', phase: 'Solid',
        position: { period: 2, group: 14 },
        meltingPoint: 3915, // K (diamond form)
        boilingPoint: 4300, // K
        standardState: 'Solid',
        electronConfiguration: '[He] 2s² 2p²',
        oxidationStates: '-4, -3, -2, -1, +1, +2, +3, +4',
        electronegativity: 2.55,
        atomicRadius: '170 pm',
        ionizationEnergy: '11.260 eV',
        density: '2.267 g/cm³ (graphite), 3.515 g/cm³ (diamond)',
        yearDiscovered: 'Ancient',
        funFacts: [
            'Basis of all known life on Earth',
            'Can form more compounds than all other elements combined',
            'Diamond and graphite are both pure carbon',
            'Fourth most abundant element in the universe'
        ],
        uses: [
            'Steel production and strengthening',
            'Pencil lead (graphite)',
            'Diamonds for cutting and jewelry',
            'Carbon fiber for lightweight materials'
        ]
    },
    {
        number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.01, category: 'nonmetal', phase: 'Gas',
        position: { period: 2, group: 15 },
        meltingPoint: 63.15, // K
        boilingPoint: 77.36, // K
        funFacts: [
            'Makes up 78% of Earth\'s atmosphere',
            'Essential for all proteins and DNA',
            'Liquid nitrogen is extremely cold (-196°C)',
            'Relatively unreactive as a gas'
        ],
        uses: [
            'Fertilizer production (ammonia)',
            'Food preservation (inert atmosphere)',
            'Cryogenic freezing',
            'Tire inflation for aircraft'
        ]
    },
    {
        number: 8, symbol: 'O', name: 'Oxygen', mass: 16.00, category: 'nonmetal', phase: 'Gas',
        position: { period: 2, group: 16 },
        meltingPoint: 54.36, // K
        boilingPoint: 90.20, // K
        funFacts: [
            'Essential for combustion and respiration',
            'Most abundant element in Earth\'s crust',
            'Liquid oxygen is magnetic',
            'Discovered independently by three scientists'
        ],
        uses: [
            'Medical oxygen therapy',
            'Steel production and welding',
            'Rocket fuel oxidizer',
            'Water treatment and purification'
        ]
    },
    {
        number: 9, symbol: 'F', name: 'Fluorine', mass: 19.00, category: 'halogen', phase: 'Gas',
        position: { period: 2, group: 17 },
        meltingPoint: 53.48, // K
        boilingPoint: 85.03, // K
        funFacts: [
            'Most reactive element known',
            'Most electronegative element',
            'Pale yellow gas at room temperature',
            'Reacts with almost every other element'
        ],
        uses: [
            'Toothpaste and water fluoridation',
            'Teflon and non-stick coatings',
            'Refrigerants and cooling systems',
            'Uranium enrichment for nuclear fuel'
        ]
    },
    {
        number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, category: 'noble-gas', phase: 'Gas',
        position: { period: 2, group: 18 },
        meltingPoint: 24.56, // K
        boilingPoint: 27.07, // K
        funFacts: [
            'Glows orange-red in electric discharge',
            'Named from Greek meaning "new"',
            'Second lightest noble gas',
            'Completely inert under normal conditions'
        ],
        uses: [
            'Neon signs and lighting',
            'High-voltage indicators',
            'Television tubes',
            'Cryogenic refrigeration'
        ]
    },
    {
        number: 11, symbol: 'Na', name: 'Sodium', mass: 22.99, category: 'alkali-metal', phase: 'Solid',
        position: { period: 3, group: 1 },
        meltingPoint: 370.87, // K
        boilingPoint: 1156, // K
        funFacts: [
            'Burns with a bright yellow flame',
            'Essential for nerve function in animals',
            'Reacts explosively with water',
            'Sixth most abundant element on Earth'
        ],
        uses: [
            'Table salt (sodium chloride)',
            'Street lighting (sodium vapor lamps)',
            'Soap and detergent production',
            'Nuclear reactor coolant'
        ]
    },
    {
        number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.31, category: 'alkaline-earth', phase: 'Solid',
        position: { period: 3, group: 2 },
        meltingPoint: 923, // K
        boilingPoint: 1363, // K
        funFacts: [
            'Burns with a brilliant white light',
            'Essential for chlorophyll in plants',
            'Eighth most abundant element in Earth\'s crust',
            'Lightest structural metal'
        ],
        uses: [
            'Lightweight alloys for aircraft',
            'Fireworks and flares',
            'Dietary supplements',
            'Desulfurization of steel'
        ]
    },
    {
        number: 13, symbol: 'Al', name: 'Aluminum', mass: 26.98, category: 'post-transition', phase: 'Solid',
        position: { period: 3, group: 13 },
        meltingPoint: 933.47, // K
        boilingPoint: 2792, // K
        funFacts: [
            'Most abundant metal in Earth\'s crust',
            'Never found free in nature',
            'More valuable than gold in the 1800s',
            'Completely recyclable without loss of properties'
        ],
        uses: [
            'Beverage cans and food packaging',
            'Aircraft and automotive parts',
            'Building construction materials',
            'Electrical transmission lines'
        ]
    },
    {
        number: 14, symbol: 'Si', name: 'Silicon', mass: 28.09, category: 'metalloid', phase: 'Solid',
        position: { period: 3, group: 14 },
        funFacts: [
            'Second most abundant element in Earth\'s crust',
            'Basis of all computer chips',
            'Forms the backbone of glass',
            'Essential for plant growth'
        ],
        uses: [
            'Computer processors and electronics',
            'Solar panels and photovoltaic cells',
            'Glass and ceramics production',
            'Silicone rubber and sealants'
        ]
    },
    {
        number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.97, category: 'nonmetal', phase: 'Solid',
        position: { period: 3, group: 15 },
        meltingPoint: 317.3, // K
        boilingPoint: 553.7, // K
        funFacts: [
            'Essential for all life (DNA and bones)',
            'White phosphorus glows in the dark',
            'Can spontaneously combust in air',
            'First element isolated from living tissue'
        ],
        uses: [
            'Fertilizers for agriculture',
            'Matches and fireworks',
            'Detergents and cleaning products',
            'Food additives and preservatives'
        ]
    },
    {
        number: 16, symbol: 'S', name: 'Sulfur', mass: 32.07, category: 'nonmetal', phase: 'Solid',
        position: { period: 3, group: 16 },
        meltingPoint: 388.36, // K
        boilingPoint: 717.87, // K
        funFacts: [
            'Known since ancient times',
            'Burns with a blue flame',
            'Gives rotten eggs their smell',
            'Essential for protein structure'
        ],
        uses: [
            'Vulcanization of rubber',
            'Sulfuric acid production',
            'Gunpowder and explosives',
            'Fungicides and pesticides'
        ]
    },
    {
        number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, category: 'halogen', phase: 'Gas',
        position: { period: 3, group: 17 },
        meltingPoint: 171.6, // K
        boilingPoint: 239.11, // K
        funFacts: [
            'Yellow-green gas with pungent odor',
            'Used as chemical weapon in WWI',
            'Essential for stomach acid production',
            'Most abundant halogen on Earth'
        ],
        uses: [
            'Water disinfection and purification',
            'PVC plastic production',
            'Bleaching agents',
            'Swimming pool sanitization'
        ]
    },
    {
        number: 18, symbol: 'Ar', name: 'Argon', mass: 39.95, category: 'noble-gas', phase: 'Gas',
        position: { period: 3, group: 18 },
        meltingPoint: 83.8, // K
        boilingPoint: 87.3, // K
        funFacts: [
            'Third most abundant gas in atmosphere',
            'Name means "lazy" in Greek',
            'Used in the first electric light bulbs',
            'Completely chemically inert'
        ],
        uses: [
            'Welding and metal processing',
            'Light bulb and fluorescent tube filling',
            'Wine preservation',
            'Growing silicon crystals'
        ]
    },
    {
        number: 19, symbol: 'K', name: 'Potassium', mass: 39.10, category: 'alkali-metal', phase: 'Solid',
        position: { period: 4, group: 1 },
        meltingPoint: 336.53, // K
        boilingPoint: 1032, // K
        funFacts: [
            'Essential for nerve and muscle function',
            'Burns with a lilac flame',
            'Softer than sodium',
            'First metal isolated by electrolysis'
        ],
        uses: [
            'Fertilizers for agriculture',
            'Salt substitutes for health',
            'Gunpowder and explosives',
            'Glass manufacturing'
        ]
    },
    {
        number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.08, category: 'alkaline-earth', phase: 'Solid',
        position: { period: 4, group: 2 },
        meltingPoint: 1115, // K
        boilingPoint: 1757, // K
        funFacts: [
            'Essential for bones and teeth',
            'Fifth most abundant element on Earth',
            'Burns with an orange-red flame',
            'Never found free in nature'
        ],
        uses: [
            'Concrete and cement production',
            'Dietary supplements',
            'Steelmaking and metallurgy',
            'Paper and pulp industry'
        ]
    },
    {
        number: 26, symbol: 'Fe', name: 'Iron', mass: 55.85, category: 'transition-metal', phase: 'Solid',
        position: { period: 4, group: 8 },
        meltingPoint: 1811, // K
        boilingPoint: 3134, // K
        funFacts: [
            'Fourth most abundant element in Earth\'s crust',
            'Essential for blood oxygen transport',
            'Most used metal in the world',
            'Core of Earth is mostly iron'
        ],
        uses: [
            'Steel production for construction',
            'Automotive and machinery parts',
            'Kitchen utensils and cookware',
            'Dietary supplements for anemia'
        ]
    },
    {
        number: 29, symbol: 'Cu', name: 'Copper', mass: 63.55, category: 'transition-metal', phase: 'Solid',
        position: { period: 4, group: 11 },
        funFacts: [
            'First metal used by humans (10,000 years ago)',
            'Excellent conductor of electricity and heat',
            'Naturally antimicrobial',
            'Turns green when exposed to air (patina)'
        ],
        uses: [
            'Electrical wiring and electronics',
            'Plumbing pipes and fittings',
            'Coins and decorative items',
            'Antimicrobial surfaces in hospitals'
        ]
    },
    {
        number: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, category: 'transition-metal', phase: 'Solid',
        position: { period: 5, group: 11 },
        funFacts: [
            'Best conductor of electricity and heat',
            'Naturally antimicrobial',
            'More reflective than any other metal',
            'Used in photography for 150+ years'
        ],
        uses: [
            'Jewelry and silverware',
            'Electronics and solar panels',
            'Medical instruments and wound dressings',
            'Mirrors and reflective coatings'
        ]
    },
    {
        number: 79, symbol: 'Au', name: 'Gold', mass: 196.97, category: 'transition-metal', phase: 'Solid',
        position: { period: 6, group: 11 },
        meltingPoint: 1337.33, // K
        boilingPoint: 3129, // K
        funFacts: [
            'This stuff NEVER gets dirty or rusty! It stays shiny FOREVER! ✨',
            'You can stretch and hammer gold more than any other metal! It\'s like metal play-dough! 🔨',
            'The name comes from Latin and means "glowing dawn" - that\'s so cool! 🌅',
            'Get this - you can hammer it SO thin that it\'s only ONE ATOM thick! That\'s invisible thin! 🤯'
        ],
        uses: [
            'Jewelry and decorative objects',
            'Electronics and computer components',
            'Dental work and medical implants',
            'Investment and currency reserves'
        ]
    }
];

// Extended data for more elements would continue here...
// This includes the most common and interesting elements for educational purposes

const periodicTableLayout = [
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
    [3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 6, 7, 8, 9, 10],
    [11, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
    [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54],
    [55, 56, 0, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86],
    [87, 88, 0, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118]
];

// Additional elements with basic data for the complete periodic table
const basicElements = [
    { number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.96, category: 'transition-metal', phase: 'Solid' },
    { number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.87, category: 'transition-metal', phase: 'Solid' },
    { number: 23, symbol: 'V', name: 'Vanadium', mass: 50.94, category: 'transition-metal', phase: 'Solid' },
    { number: 24, symbol: 'Cr', name: 'Chromium', mass: 51.996, category: 'transition-metal', phase: 'Solid' },
    { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.94, category: 'transition-metal', phase: 'Solid' },
    { number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.93, category: 'transition-metal', phase: 'Solid' },
    { number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.69, category: 'transition-metal', phase: 'Solid' },
    { number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, category: 'post-transition', phase: 'Solid' },
    { number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.72, category: 'post-transition', phase: 'Solid' },
    { number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.63, category: 'metalloid', phase: 'Solid' },
    { number: 33, symbol: 'As', name: 'Arsenic', mass: 74.92, category: 'metalloid', phase: 'Solid' },
    { number: 34, symbol: 'Se', name: 'Selenium', mass: 78.97, category: 'nonmetal', phase: 'Solid' },
    { number: 35, symbol: 'Br', name: 'Bromine', mass: 79.90, category: 'halogen', phase: 'Liquid' },
    { number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.80, category: 'noble-gas', phase: 'Gas' },
    { number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.47, category: 'alkali-metal', phase: 'Solid' },
    { number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62, category: 'alkaline-earth', phase: 'Solid' },
    { number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.91, category: 'transition-metal', phase: 'Solid' },
    { number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.22, category: 'transition-metal', phase: 'Solid' },
    { number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.91, category: 'transition-metal', phase: 'Solid' },
    { number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95, category: 'transition-metal', phase: 'Solid' },
    { number: 43, symbol: 'Tc', name: 'Technetium', mass: 98, category: 'transition-metal', phase: 'Solid' },
    { number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.07, category: 'transition-metal', phase: 'Solid' },
    { number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.91, category: 'transition-metal', phase: 'Solid' },
    { number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.42, category: 'transition-metal', phase: 'Solid' },
    { number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.41, category: 'post-transition', phase: 'Solid' },
    { number: 49, symbol: 'In', name: 'Indium', mass: 114.82, category: 'post-transition', phase: 'Solid' },
    { number: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, category: 'post-transition', phase: 'Solid' },
    { number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.76, category: 'metalloid', phase: 'Solid' },
    { number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.60, category: 'metalloid', phase: 'Solid' },
    { number: 53, symbol: 'I', name: 'Iodine', mass: 126.90, category: 'halogen', phase: 'Solid' },
    { number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.29, category: 'noble-gas', phase: 'Gas' },
    { number: 55, symbol: 'Cs', name: 'Cesium', mass: 132.91, category: 'alkali-metal', phase: 'Solid' },
    { number: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, category: 'alkaline-earth', phase: 'Solid' },
    { 
        number: 64, 
        symbol: 'Gd', 
        name: 'Gadolinium', 
        mass: 144.24, 
        category: 'lanthanide', 
        phase: 'Solid',
        position: { period: 6, group: 3 },
        standardState: 'Solid',
        electronConfiguration: '[Xe] 6s² 4f⁷ 5d¹',
        oxidationStates: '+3',
        electronegativity: 1.14,
        atomicRadius: '229 pm',
        ionizationEnergy: '5.525 eV',
        meltingPoint: 1294, // K
        boilingPoint: 3347, // K
        density: '7.01 g/cm³',
        yearDiscovered: 1885,
        funFacts: [
            'Has the highest neutron absorption cross-section of any element',
            'Named after Finnish chemist Johan Gadolin',
            'Used in MRI contrast agents',
            'Has unique magnetic properties at room temperature'
        ],
        uses: [
            'MRI contrast enhancement',
            'Neutron radiography',
            'Data storage devices',
            'Control rods in nuclear reactors'
        ]
    },
    { number: 72, symbol: 'Hf', name: 'Hafnium', mass: 178.49, category: 'transition-metal', phase: 'Solid' },
    { number: 73, symbol: 'Ta', name: 'Tantalum', mass: 180.95, category: 'transition-metal', phase: 'Solid' },
    { number: 74, symbol: 'W', name: 'Tungsten', mass: 183.84, category: 'transition-metal', phase: 'Solid' },
    { number: 75, symbol: 'Re', name: 'Rhenium', mass: 186.21, category: 'transition-metal', phase: 'Solid' },
    { number: 76, symbol: 'Os', name: 'Osmium', mass: 190.23, category: 'transition-metal', phase: 'Solid' },
    { number: 77, symbol: 'Ir', name: 'Iridium', mass: 192.22, category: 'transition-metal', phase: 'Solid' },
    { number: 78, symbol: 'Pt', name: 'Platinum', mass: 195.08, category: 'transition-metal', phase: 'Solid' },
    { number: 80, symbol: 'Hg', name: 'Mercury', mass: 200.59, category: 'post-transition', phase: 'Liquid' },
    { number: 81, symbol: 'Tl', name: 'Thallium', mass: 204.38, category: 'post-transition', phase: 'Solid' },
    { number: 82, symbol: 'Pb', name: 'Lead', mass: 207.2, category: 'post-transition', phase: 'Solid' },
    { number: 83, symbol: 'Bi', name: 'Bismuth', mass: 208.98, category: 'post-transition', phase: 'Solid' },
    { number: 84, symbol: 'Po', name: 'Polonium', mass: 209, category: 'post-transition', phase: 'Solid' },
    { number: 85, symbol: 'At', name: 'Astatine', mass: 210, category: 'halogen', phase: 'Solid' },
    { number: 86, symbol: 'Rn', name: 'Radon', mass: 222, category: 'noble-gas', phase: 'Gas' },
    { number: 87, symbol: 'Fr', name: 'Francium', mass: 223, category: 'alkali-metal', phase: 'Solid' },
    { number: 88, symbol: 'Ra', name: 'Radium', mass: 226, category: 'alkaline-earth', phase: 'Solid' },
    { number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: 267, category: 'transition-metal', phase: 'Solid' },
    { number: 105, symbol: 'Db', name: 'Dubnium', mass: 270, category: 'transition-metal', phase: 'Solid' },
    { number: 106, symbol: 'Sg', name: 'Seaborgium', mass: 271, category: 'transition-metal', phase: 'Solid' },
    { number: 107, symbol: 'Bh', name: 'Bohrium', mass: 270, category: 'transition-metal', phase: 'Solid' },
    { number: 108, symbol: 'Hs', name: 'Hassium', mass: 277, category: 'transition-metal', phase: 'Solid' },
    { number: 109, symbol: 'Mt', name: 'Meitnerium', mass: 276, category: 'transition-metal', phase: 'Solid' },
    { number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: 281, category: 'transition-metal', phase: 'Solid' },
    { number: 111, symbol: 'Rg', name: 'Roentgenium', mass: 280, category: 'transition-metal', phase: 'Solid' },
    { number: 112, symbol: 'Cn', name: 'Copernicium', mass: 285, category: 'post-transition', phase: 'Solid' },
    { number: 113, symbol: 'Nh', name: 'Nihonium', mass: 284, category: 'post-transition', phase: 'Solid' },
    { number: 114, symbol: 'Fl', name: 'Flerovium', mass: 289, category: 'post-transition', phase: 'Solid' },
    { number: 115, symbol: 'Mc', name: 'Moscovium', mass: 288, category: 'post-transition', phase: 'Solid' },
    { number: 116, symbol: 'Lv', name: 'Livermorium', mass: 293, category: 'post-transition', phase: 'Solid' },
    { number: 117, symbol: 'Ts', name: 'Tennessine', mass: 294, category: 'halogen', phase: 'Solid' },
    { number: 118, symbol: 'Og', name: 'Oganesson', mass: 294, category: 'noble-gas', phase: 'Solid' }
];

// Merge detailed and basic elements
const allElements = [...elementsData, ...basicElements].sort((a, b) => a.number - b.number);

// Create a lookup object for easy access with default phase data
const elementLookup = {};
allElements.forEach(element => {
    elementLookup[element.number] = getElementWithDefaults(element);
});