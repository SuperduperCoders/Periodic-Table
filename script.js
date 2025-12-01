// Sound System Class
class SoundSystem {
    constructor() {
        this.audioContext = null;
        this.isEnabled = true;
        this.sounds = {};
        this.initAudioContext();
        this.createSounds();
    }
    
    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio not supported');
            this.isEnabled = false;
        }
    }
    
    createSounds() {
        if (!this.isEnabled) return;
        
        // Define frequency ranges for different element categories
        this.categoryFrequencies = {
            'alkali-metal': 200,      // Deep bass
            'alkaline-earth': 250,    // Low
            'transition-metal': 300,  // Mid-low
            'post-transition': 350,   // Mid
            'metalloid': 400,         // Mid-high
            'nonmetal': 450,          // High
            'halogen': 500,           // Higher
            'noble-gas': 550,         // Highest
            'lanthanide': 280,        // Low-mid
            'actinide': 320          // Mid-low
        };
    }
    
    playElementSound(category) {
        if (!this.isEnabled || !this.audioContext) return;
        
        try {
            const frequency = this.categoryFrequencies[category] || 400;
            this.playTone(frequency, 0.1, 0.3, 'sine');
        } catch (e) {
            console.log('Sound play failed');
        }
    }
    
    playSuccessSound() {
        if (!this.isEnabled) return;
        this.playChord([523.25, 659.25, 783.99], 0.15, 0.5); // C major chord
    }
    
    playErrorSound() {
        if (!this.isEnabled) return;
        this.playTone(150, 0.2, 0.3, 'triangle');
    }
    
    playQuizCorrect() {
        if (!this.isEnabled) return;
        // Happy ascending notes
        const notes = [523.25, 659.25, 783.99]; // C-E-G
        notes.forEach((freq, index) => {
            setTimeout(() => this.playTone(freq, 0.1, 0.2, 'sine'), index * 100);
        });
    }
    
    playQuizIncorrect() {
        if (!this.isEnabled) return;
        // Descending sad notes
        this.playTone(440, 0.15, 0.3, 'sawtooth');
        setTimeout(() => this.playTone(330, 0.15, 0.3, 'sawtooth'), 150);
    }
    
    playRandomElementSound() {
        if (!this.isEnabled) return;
        // Magical sparkle sound
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const freq = 800 + Math.random() * 400;
                this.playTone(freq, 0.05, 0.1, 'sine');
            }, i * 50);
        }
    }
    
    playTone(frequency, volume, duration, waveform = 'sine') {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = waveform;
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    playChord(frequencies, volume, duration) {
        frequencies.forEach(freq => {
            this.playTone(freq, volume / frequencies.length, duration, 'sine');
        });
    }
    
    toggle() {
        this.isEnabled = !this.isEnabled;
        return this.isEnabled;
    }
}

// Element Comparison System
// Theme System
class ThemeManager {
    constructor(soundSystem) {
        this.soundSystem = soundSystem;
        this.currentTheme = 'dark-lab';
        this.themes = {
            'dark-lab': {
                name: 'Dark Lab',
                description: 'Classic scientific laboratory aesthetic'
            },
            'cyberpunk': {
                name: 'Cyberpunk',
                description: 'Neon-lit futuristic laboratory'
            },
            'classic': {
                name: 'Classic',
                description: 'Traditional textbook style'
            },
            'space': {
                name: 'Space',
                description: 'Cosmic exploration theme'
            },
            'matrix': {
                name: 'Matrix',
                description: 'Digital reality simulation'
            },
            'retro': {
                name: 'Retro Wave',
                description: '80s synthwave aesthetic'
            }
        };
        
        this.init();
    }
    
    init() {
        // Load saved theme
        const savedTheme = localStorage.getItem('periodic-table-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.setTheme(savedTheme);
        }
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.setTheme(theme);
                this.soundSystem.playSuccessSound();
            });
        });
    }
    
    setTheme(themeName) {
        if (!this.themes[themeName]) return;
        
        // Remove current theme class
        document.body.classList.remove(`theme-${this.currentTheme}`);
        
        // Add new theme class
        document.body.classList.add(`theme-${themeName}`);
        
        // Update active theme option
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('active');
            if (option.dataset.theme === themeName) {
                option.classList.add('active');
            }
        });
        
        this.currentTheme = themeName;
        
        // Save theme preference
        localStorage.setItem('periodic-table-theme', themeName);
        
        // Add transition effects
        this.animateThemeChange();
    }
    
    animateThemeChange() {
        const elements = document.querySelectorAll('.element');
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                }, 100);
            }, index * 2);
        });
    }
    
    getThemeInfo() {
        return this.themes[this.currentTheme];
    }
}

class ElementComparison {
    constructor(soundSystem) {
        this.soundSystem = soundSystem;
        this.comparedElements = [];
        this.maxComparisons = 4;
        this.modal = document.getElementById('comparisonModal');
        this.grid = document.getElementById('comparisonGrid');
        this.charts = document.getElementById('comparisonCharts');
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        document.getElementById('closeComparison').addEventListener('click', () => this.close());
        document.getElementById('clearComparison').addEventListener('click', () => this.clearAll());
        
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }
    
    addElement(element) {
        if (this.comparedElements.length >= this.maxComparisons) {
            this.showMessage('Maximum 4 elements can be compared at once');
            return false;
        }
        
        if (this.comparedElements.find(el => el.number === element.number)) {
            this.showMessage('Element already in comparison');
            return false;
        }
        
        this.comparedElements.push(element);
        this.updateDisplay();
        this.soundSystem.playElementSound(element.category);
        
        // Add visual indicator to the element
        const elementDiv = document.querySelector(`[data-atomic-number="${element.number}"]`);
        if (elementDiv) {
            elementDiv.classList.add('in-comparison');
        }
        
        return true;
    }
    
    removeElement(element) {
        this.comparedElements = this.comparedElements.filter(el => el.number !== element.number);
        this.updateDisplay();
        
        // Remove visual indicator
        const elementDiv = document.querySelector(`[data-atomic-number="${element.number}"]`);
        if (elementDiv) {
            elementDiv.classList.remove('in-comparison');
        }
    }
    
    clearAll() {
        // Remove all visual indicators
        this.comparedElements.forEach(element => {
            const elementDiv = document.querySelector(`[data-atomic-number="${element.number}"]`);
            if (elementDiv) {
                elementDiv.classList.remove('in-comparison');
            }
        });
        
        this.comparedElements = [];
        this.updateDisplay();
    }
    
    updateDisplay() {
        this.renderComparisonCards();
        this.renderCharts();
    }
    
    renderComparisonCards() {
        if (this.comparedElements.length === 0) {
            this.grid.innerHTML = '<div class="empty-comparison">Click on elements in the periodic table to add them for comparison</div>';
            return;
        }
        
        this.grid.innerHTML = this.comparedElements.map(element => `
            <div class="comparison-card">
                <div class="comparison-element-header">
                    <div class="comparison-element-symbol ${element.category}">
                        ${element.symbol}
                    </div>
                    <div class="comparison-element-info">
                        <h3>${element.name}</h3>
                        <div class="atomic-number">Atomic #${element.number}</div>
                    </div>
                    <button class="remove-element" onclick="comparison.removeElement({number: ${element.number}})">×</button>
                </div>
                <div class="comparison-properties">
                    <div class="comparison-property">
                        <span class="property-label">Atomic Mass:</span>
                        <span class="property-value">${element.mass} u</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Category:</span>
                        <span class="property-value">${this.formatCategory(element.category)}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Standard State:</span>
                        <span class="property-value">${element.standardState || element.phase || '-'}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Melting Point:</span>
                        <span class="property-value">${element.meltingPoint ? element.meltingPoint + ' K' : '-'}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Boiling Point:</span>
                        <span class="property-value">${element.boilingPoint ? element.boilingPoint + ' K' : '-'}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Density:</span>
                        <span class="property-value">${element.density || '-'}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Electronegativity:</span>
                        <span class="property-value">${element.electronegativity || '-'}</span>
                    </div>
                    <div class="comparison-property">
                        <span class="property-label">Year Discovered:</span>
                        <span class="property-value">${element.yearDiscovered || '-'}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    renderCharts() {
        if (this.comparedElements.length < 2) {
            this.charts.innerHTML = '<div class="empty-comparison">Add at least 2 elements to see comparison charts</div>';
            return;
        }
        
        const charts = [
            { property: 'mass', title: 'Atomic Mass Comparison', unit: 'u' },
            { property: 'meltingPoint', title: 'Melting Point Comparison', unit: 'K' },
            { property: 'boilingPoint', title: 'Boiling Point Comparison', unit: 'K' },
            { property: 'electronegativity', title: 'Electronegativity Comparison', unit: '' }
        ];
        
        this.charts.innerHTML = charts.map(chart => {
            const validElements = this.comparedElements.filter(el => el[chart.property] && !isNaN(parseFloat(el[chart.property])));
            
            if (validElements.length < 2) {
                return `
                    <div class="chart-container">
                        <div class="chart-title">${chart.title}</div>
                        <div style="text-align: center; color: #a0aec0; padding: 20px;">
                            Not enough data available for comparison
                        </div>
                    </div>
                `;
            }
            
            const maxValue = Math.max(...validElements.map(el => parseFloat(el[chart.property])));
            
            return `
                <div class="chart-container">
                    <div class="chart-title">${chart.title}</div>
                    <div class="bar-chart">
                        ${validElements.map(element => {
                            const value = parseFloat(element[chart.property]);
                            const height = (value / maxValue) * 100;
                            return `
                                <div class="chart-bar ${element.category}" style="height: ${height}%">
                                    <div class="bar-value">${value}${chart.unit}</div>
                                    <div class="bar-label">${element.symbol}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }
    
    show() {
        this.modal.style.display = 'block';
        this.updateDisplay();
    }
    
    close() {
        this.modal.style.display = 'none';
    }
    
    showMessage(message) {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 107, 107, 0.9);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 3000;
            animation: fadeIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
}

class PeriodicTable {
    constructor() {
        this.selectedElement = null;
        this.periodicTableContainer = document.getElementById('periodicTable');
        this.elementInfo = document.getElementById('elementInfo');
        this.soundSystem = new SoundSystem();
        this.themeManager = new ThemeManager(this.soundSystem);
        this.comparison = new ElementComparison(this.soundSystem);
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.createPeriodicTable();
        this.setupEventListeners();
        this.setupFilters();
        this.showDefaultInfo();
    }

    createPeriodicTable() {
        periodicTableLayout.forEach((row, rowIndex) => {
            row.forEach((atomicNumber, colIndex) => {
                if (atomicNumber === 0) {
                    // Empty cell
                    const emptyCell = document.createElement('div');
                    emptyCell.className = 'empty-cell';
                    this.periodicTableContainer.appendChild(emptyCell);
                } else {
                    const element = elementLookup[atomicNumber];
                    if (element) {
                        const elementDiv = this.createElement(element);
                        this.periodicTableContainer.appendChild(elementDiv);
                    }
                }
            });
        });
    }

    createElement(element) {
        const elementDiv = document.createElement('div');
        elementDiv.className = `element ${element.category}`;
        elementDiv.dataset.atomicNumber = element.number;
        
        elementDiv.innerHTML = `
            <span class="element-number">${element.number}</span>
            <span class="element-symbol">${element.symbol}</span>
            <span class="element-name">${element.name}</span>
        `;

        // Add event listeners
        elementDiv.addEventListener('click', (e) => {
            if (e.ctrlKey || e.metaKey) {
                // Ctrl+click to add to comparison
                this.comparison.addElement(element);
            } else {
                this.selectElement(element);
                this.soundSystem.playElementSound(element.category);
            }
        });
        elementDiv.addEventListener('mouseenter', () => this.showElementPreview(element));
        elementDiv.addEventListener('mouseleave', () => this.hideElementPreview());

        return elementDiv;
    }

    selectElement(element) {
        // Remove previous selection
        const previousSelected = document.querySelector('.element.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }

        // Add selection to current element
        const currentElement = document.querySelector(`[data-atomic-number="${element.number}"]`);
        currentElement.classList.add('selected');

        this.selectedElement = element;
        this.updateElementInfo(element);
        this.animateInfoPanel();
    }

    showElementPreview(element) {
        if (this.selectedElement && this.selectedElement.number === element.number) {
            return; // Don't show preview for selected element
        }

        // Quick preview on hover
        document.getElementById('elementName').textContent = element.name;
        document.getElementById('elementSymbol').textContent = element.symbol;
        document.getElementById('atomicNumber').textContent = element.number;
        document.getElementById('atomicMass').textContent = element.mass;
        document.getElementById('category').textContent = this.formatCategory(element.category);
        document.getElementById('phase').textContent = element.phase;
    }

    hideElementPreview() {
        if (this.selectedElement) {
            // Restore selected element info
            this.updateElementInfo(this.selectedElement);
        } else {
            this.showDefaultInfo();
        }
    }

    updateElementInfo(element) {
        document.getElementById('elementName').textContent = element.name;
        document.getElementById('elementSymbol').textContent = element.symbol;
        document.getElementById('atomicNumber').textContent = element.number;
        document.getElementById('atomicMass').textContent = element.mass + ' u';
        document.getElementById('standardState').textContent = element.standardState || element.phase || '-';
        document.getElementById('category').textContent = this.formatCategory(element.category);
        document.getElementById('electronConfiguration').textContent = element.electronConfiguration || '-';
        document.getElementById('oxidationStates').textContent = element.oxidationStates || '-';
        document.getElementById('electronegativity').textContent = element.electronegativity || '-';
        document.getElementById('atomicRadius').textContent = element.atomicRadius || '-';
        document.getElementById('ionizationEnergy').textContent = element.ionizationEnergy || '-';
        document.getElementById('meltingPoint').textContent = element.meltingPoint ? `${element.meltingPoint} K` : '-';
        document.getElementById('boilingPoint').textContent = element.boilingPoint ? `${element.boilingPoint} K` : '-';
        document.getElementById('density').textContent = element.density || '-';
        document.getElementById('yearDiscovered').textContent = element.yearDiscovered || '-';

        // Update fun facts
        const funFactsList = document.getElementById('funFactsList');
        funFactsList.innerHTML = '';
        if (element.funFacts && element.funFacts.length > 0) {
            element.funFacts.forEach(fact => {
                const li = document.createElement('li');
                li.textContent = fact;
                li.style.opacity = '0';
                li.style.transform = 'translateY(10px)';
                funFactsList.appendChild(li);
                
                // Animate in
                setTimeout(() => {
                    li.style.transition = 'all 0.3s ease';
                    li.style.opacity = '1';
                    li.style.transform = 'translateY(0)';
                }, funFactsList.children.length * 100);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'Fun facts coming soon!';
            funFactsList.appendChild(li);
        }

        // Update uses
        const usesList = document.getElementById('usesList');
        usesList.innerHTML = '';
        if (element.uses && element.uses.length > 0) {
            element.uses.forEach(use => {
                const li = document.createElement('li');
                li.textContent = use;
                li.style.opacity = '0';
                li.style.transform = 'translateY(10px)';
                usesList.appendChild(li);
                
                // Animate in
                setTimeout(() => {
                    li.style.transition = 'all 0.3s ease';
                    li.style.opacity = '1';
                    li.style.transform = 'translateY(0)';
                }, usesList.children.length * 100);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'Uses information coming soon!';
            usesList.appendChild(li);
        }
    }

    showDefaultInfo() {
        document.getElementById('elementName').textContent = 'Select an element';
        document.getElementById('elementSymbol').textContent = '';
        document.getElementById('atomicNumber').textContent = '-';
        document.getElementById('atomicMass').textContent = '-';
        document.getElementById('category').textContent = '-';
        document.getElementById('phase').textContent = '-';

        document.getElementById('funFactsList').innerHTML = '<li>Click on an element to learn more!</li>';
        document.getElementById('usesList').innerHTML = '<li>Select an element to see its applications</li>';
    }

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    animateInfoPanel() {
        this.elementInfo.style.transform = 'scale(0.95)';
        this.elementInfo.style.opacity = '0.8';
        
        setTimeout(() => {
            this.elementInfo.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            this.elementInfo.style.transform = 'scale(1)';
            this.elementInfo.style.opacity = '1';
        }, 50);
    }

    setupEventListeners() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.selectedElement) return;

            let newAtomicNumber = this.selectedElement.number;
            
            switch(e.key) {
                case 'ArrowLeft':
                    newAtomicNumber = Math.max(1, this.selectedElement.number - 1);
                    break;
                case 'ArrowRight':
                    newAtomicNumber = Math.min(118, this.selectedElement.number + 1);
                    break;
                case 'ArrowUp':
                    newAtomicNumber = Math.max(1, this.selectedElement.number - 18);
                    break;
                case 'ArrowDown':
                    newAtomicNumber = Math.min(118, this.selectedElement.number + 18);
                    break;
                case 'Escape':
                    this.clearSelection();
                    return;
                default:
                    return;
            }

            const newElement = elementLookup[newAtomicNumber];
            if (newElement) {
                this.selectElement(newElement);
                e.preventDefault();
            }
        });

        // Search functionality
        this.createSearchBox();
    }
    
    setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                this.applyFilter(filter);
                this.soundSystem.playElementSound('transition-metal');
                
                // Update active filter button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
    
    applyFilter(filter) {
        this.currentFilter = filter;
        const elements = document.querySelectorAll('.element');
        
        elements.forEach(elementDiv => {
            const atomicNumber = parseInt(elementDiv.dataset.atomicNumber);
            const element = elementLookup[atomicNumber];
            
            let shouldShow = true;
            
            switch(filter) {
                case 'metals':
                    shouldShow = ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'lanthanide', 'actinide'].includes(element.category);
                    break;
                case 'nonmetals':
                    shouldShow = ['nonmetal', 'halogen', 'metalloid'].includes(element.category);
                    break;
                case 'noble-gas':
                    shouldShow = element.category === 'noble-gas';
                    break;
                default:
                    shouldShow = true;
            }
            
            if (shouldShow) {
                elementDiv.classList.remove('filtered-out');
            } else {
                elementDiv.classList.add('filtered-out');
            }
        });
    }

    createSearchBox() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" id="elementSearch" placeholder="Search elements..." />
            <div id="searchResults" class="search-results"></div>
        `;
        
        document.querySelector('header').appendChild(searchContainer);

        const searchInput = document.getElementById('elementSearch');
        const searchResults = document.getElementById('searchResults');

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length === 0) {
                searchResults.style.display = 'none';
                return;
            }

            const matches = allElements.filter(element => 
                element.name.toLowerCase().includes(query) ||
                element.symbol.toLowerCase().includes(query) ||
                element.number.toString().includes(query)
            );

            if (matches.length > 0) {
                searchResults.innerHTML = matches.slice(0, 8).map(element => 
                    `<div class="search-result" data-atomic-number="${element.number}">
                        <span class="search-symbol">${element.symbol}</span>
                        <span class="search-name">${element.name}</span>
                        <span class="search-number">#${element.number}</span>
                    </div>`
                ).join('');
                
                searchResults.style.display = 'block';
                
                // Add click listeners to search results
                searchResults.querySelectorAll('.search-result').forEach(result => {
                    result.addEventListener('click', () => {
                        const atomicNumber = parseInt(result.dataset.atomicNumber);
                        const element = elementLookup[atomicNumber];
                        this.selectElement(element);
                        searchInput.value = '';
                        searchResults.style.display = 'none';
                    });
                });
            } else {
                searchResults.innerHTML = '<div class="no-results">No elements found</div>';
                searchResults.style.display = 'block';
            }
        });

        // Hide search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    clearSelection() {
        const selected = document.querySelector('.element.selected');
        if (selected) {
            selected.classList.remove('selected');
        }
        this.selectedElement = null;
        this.showDefaultInfo();
    }

    // Random element feature
    showRandomElement() {
        const randomIndex = Math.floor(Math.random() * allElements.length);
        const randomElement = allElements[randomIndex];
        this.selectElement(randomElement);
        this.soundSystem.playRandomElementSound();
    }
}

// Fun interactive features
class ElementAnimations {
    static addSparkleEffect(element) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#fff';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        
        const rect = element.getBoundingClientRect();
        sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }

    static addFireworkEffect() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.position = 'fixed';
                firework.style.width = '6px';
                firework.style.height = '6px';
                firework.style.borderRadius = '50%';
                firework.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
                firework.style.left = Math.random() * window.innerWidth + 'px';
                firework.style.top = Math.random() * window.innerHeight + 'px';
                firework.style.animation = 'firework 2s ease-out forwards';
                firework.style.pointerEvents = 'none';
                
                document.body.appendChild(firework);
                setTimeout(() => firework.remove(), 2000);
            }, i * 100);
        }
    }
}

// Add CSS animations for effects
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% { opacity: 1; transform: scale(0) rotate(0deg); }
        50% { opacity: 1; transform: scale(1) rotate(180deg); }
        100% { opacity: 0; transform: scale(0) rotate(360deg); }
    }
    
    @keyframes firework {
        0% { opacity: 1; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
    
    .search-container {
        margin-top: 20px;
        position: relative;
        max-width: 300px;
        margin-left: auto;
        margin-right: auto;
    }
    
    #elementSearch {
        width: 100%;
        padding: 12px 16px;
        border: none;
        border-radius: 25px;
        background: rgba(255, 255, 255, 0.9);
        font-size: 16px;
        outline: none;
        transition: all 0.3s ease;
    }
    
    #elementSearch:focus {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    .search-results {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        max-height: 300px;
        overflow-y: auto;
        display: none;
    }
    
    .search-result {
        padding: 12px 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: background 0.2s ease;
    }
    
    .search-result:hover {
        background: #f8f9fa;
    }
    
    .search-symbol {
        font-weight: bold;
        color: #667eea;
        min-width: 30px;
    }
    
    .search-name {
        flex: 1;
        color: #333;
    }
    
    .search-number {
        color: #666;
        font-size: 0.9em;
    }
    
    .no-results {
        padding: 12px 16px;
        color: #666;
        text-align: center;
    }
`;
document.head.appendChild(style);

// Initialize the periodic table when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const periodicTable = new PeriodicTable();
    
    // Add some fun interactions
    let clickCount = 0;
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('element')) {
            clickCount++;
            ElementAnimations.addSparkleEffect(e.target);
            
            // Special effects for certain milestones
            if (clickCount % 10 === 0) {
                ElementAnimations.addFireworkEffect();
                periodicTable.soundSystem.playSuccessSound();
            }
        }
    });
    
    // Add sound toggle button
    const soundButton = document.createElement('button');
    soundButton.textContent = '🔊 Sound';
    soundButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 10px 15px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        border: 2px solid rgba(102, 126, 234, 0.5);
        border-radius: 20px;
        cursor: pointer;
        font-size: 14px;
        font-weight: bold;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    soundButton.addEventListener('click', () => {
        const isEnabled = periodicTable.soundSystem.toggle();
        soundButton.textContent = isEnabled ? '🔊 Sound' : '🔇 Muted';
        soundButton.style.background = isEnabled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 107, 107, 0.2)';
    });
    
    document.body.appendChild(soundButton);
    
    // Add comparison button
    const comparisonButton = document.createElement('button');
    comparisonButton.textContent = '🔬 Compare Elements';
    comparisonButton.style.cssText = `
        position: fixed;
        bottom: 140px;
        right: 20px;
        padding: 12px 20px;
        background: linear-gradient(135deg, #48bb78, #38a169);
        color: white;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    comparisonButton.addEventListener('click', () => {
        periodicTable.comparison.show();
    });
    
    comparisonButton.addEventListener('mouseenter', () => {
        comparisonButton.style.transform = 'translateY(-2px)';
        comparisonButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    
    comparisonButton.addEventListener('mouseleave', () => {
        comparisonButton.style.transform = 'translateY(0)';
        comparisonButton.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    });
    
    document.body.appendChild(comparisonButton);
    
    // Make comparison accessible globally for the remove buttons
    window.comparison = periodicTable.comparison;
    
    // Add random element button
    const randomButton = document.createElement('button');
    randomButton.textContent = '🎲 Random Element';
    randomButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    randomButton.addEventListener('click', () => {
        periodicTable.showRandomElement();
        ElementAnimations.addFireworkEffect();
    });
    
    randomButton.addEventListener('mouseenter', () => {
        randomButton.style.transform = 'translateY(-2px)';
        randomButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    
    randomButton.addEventListener('mouseleave', () => {
        randomButton.style.transform = 'translateY(0)';
        randomButton.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    });
    
    document.body.appendChild(randomButton);
    
    console.log('🧪 Interactive Periodic Table loaded successfully!');
    console.log('💡 Tips: Use arrow keys to navigate, search for elements, or click the random button!');
});

// Quiz System Class
class ElementQuiz {
    constructor(soundSystem) {
        this.soundSystem = soundSystem;
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.streak = 0;
        this.totalQuestions = 10;
        this.isQuizActive = false;
        
        this.quizModal = document.getElementById('quizModal');
        this.questionText = document.getElementById('questionText');
        this.quizOptions = document.getElementById('quizOptions');
        this.quizFeedback = document.getElementById('quizFeedback');
        this.scoreElement = document.getElementById('quizScore');
        this.streakElement = document.getElementById('quizStreak');
        this.currentQuestionElement = document.getElementById('currentQuestion');
        this.totalQuestionsElement = document.getElementById('totalQuestions');
        
        this.setupEventListeners();
        this.generateQuestionBank();
    }
    
    setupEventListeners() {
        document.getElementById('closeQuiz').addEventListener('click', () => this.closeQuiz());
        document.getElementById('nextQuestion').addEventListener('click', () => this.nextQuestion());
        document.getElementById('finishQuiz').addEventListener('click', () => this.finishQuiz());
        document.getElementById('restartQuiz').addEventListener('click', () => this.startQuiz());
        
        // Close quiz when clicking outside
        this.quizModal.addEventListener('click', (e) => {
            if (e.target === this.quizModal) {
                this.closeQuiz();
            }
        });
    }
    
    generateQuestionBank() {
        const questionTypes = [
            this.generateSymbolQuestion,
            this.generateNameQuestion,
            this.generateAtomicNumberQuestion,
            this.generateCategoryQuestion,
            this.generatePropertyQuestion
        ];
        
        this.allQuestions = [];
        
        // Generate multiple questions of each type
        for (let i = 0; i < 50; i++) {
            const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
            const question = questionType.call(this);
            if (question) {
                this.allQuestions.push(question);
            }
        }
    }
    
    generateSymbolQuestion() {
        const element = this.getRandomElement();
        const options = this.generateOptions(element, 'symbol', 4);
        
        return {
            question: `What is the chemical symbol for ${element.name}?`,
            options: options,
            correctAnswer: element.symbol,
            explanation: `${element.name} has the symbol ${element.symbol}. ${element.funFacts ? element.funFacts[0] || '' : ''}`
        };
    }
    
    generateNameQuestion() {
        const element = this.getRandomElement();
        const options = this.generateOptions(element, 'name', 4);
        
        return {
            question: `Which element has the symbol "${element.symbol}"?`,
            options: options,
            correctAnswer: element.name,
            explanation: `${element.symbol} is the symbol for ${element.name}. It has atomic number ${element.number}.`
        };
    }
    
    generateAtomicNumberQuestion() {
        const element = this.getRandomElement();
        const options = this.generateNumericOptions(element.number, 4);
        
        return {
            question: `What is the atomic number of ${element.name}?`,
            options: options,
            correctAnswer: element.number.toString(),
            explanation: `${element.name} has ${element.number} protons, making its atomic number ${element.number}.`
        };
    }
    
    generateCategoryQuestion() {
        const element = this.getRandomElement();
        const categories = ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'metalloid', 'nonmetal', 'halogen', 'noble-gas'];
        const options = this.shuffleArray([
            this.formatCategory(element.category),
            ...categories.filter(cat => cat !== element.category)
                .slice(0, 3)
                .map(cat => this.formatCategory(cat))
        ]);
        
        return {
            question: `What category does ${element.name} belong to?`,
            options: options,
            correctAnswer: this.formatCategory(element.category),
            explanation: `${element.name} is classified as ${this.formatCategory(element.category)}.`
        };
    }
    
    generatePropertyQuestion() {
        const element = this.getRandomElement();
        if (!element.meltingPoint && !element.boilingPoint && !element.density) {
            return null; // Skip if no property data
        }
        
        const properties = [];
        if (element.meltingPoint) properties.push({name: 'melting point', value: `${element.meltingPoint} K`, prop: 'meltingPoint'});
        if (element.boilingPoint) properties.push({name: 'boiling point', value: `${element.boilingPoint} K`, prop: 'boilingPoint'});
        if (element.density) properties.push({name: 'density', value: element.density, prop: 'density'});
        
        if (properties.length === 0) return null;
        
        const property = properties[Math.floor(Math.random() * properties.length)];
        const options = this.generatePropertyOptions(element, property.prop, 4);
        
        return {
            question: `What is the ${property.name} of ${element.name}?`,
            options: options,
            correctAnswer: property.value,
            explanation: `${element.name} has a ${property.name} of ${property.value}.`
        };
    }
    
    getRandomElement() {
        return allElements[Math.floor(Math.random() * allElements.length)];
    }
    
    generateOptions(correctElement, property, count) {
        const options = [correctElement[property]];
        const otherElements = allElements.filter(el => el[property] !== correctElement[property]);
        
        while (options.length < count && otherElements.length > 0) {
            const randomIndex = Math.floor(Math.random() * otherElements.length);
            const option = otherElements[randomIndex][property];
            if (!options.includes(option)) {
                options.push(option);
            }
            otherElements.splice(randomIndex, 1);
        }
        
        return this.shuffleArray(options);
    }
    
    generateNumericOptions(correct, count) {
        const options = [correct];
        const range = 10;
        
        while (options.length < count) {
            const variation = Math.floor(Math.random() * range * 2) - range;
            const option = Math.max(1, correct + variation);
            if (!options.includes(option)) {
                options.push(option);
            }
        }
        
        return this.shuffleArray(options.map(n => n.toString()));
    }
    
    generatePropertyOptions(element, property, count) {
        const correct = element[property];
        const options = [property === 'meltingPoint' || property === 'boilingPoint' ? `${correct} K` : correct];
        
        // Generate similar values for other options
        for (let i = 1; i < count; i++) {
            let variation;
            if (property === 'meltingPoint' || property === 'boilingPoint') {
                variation = correct + (Math.random() - 0.5) * correct * 0.5;
                options.push(`${Math.round(variation)} K`);
            } else if (property === 'density') {
                variation = correct * (0.5 + Math.random());
                options.push(variation.toFixed(2));
            }
        }
        
        return this.shuffleArray(options);
    }
    
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }
    
    startQuiz() {
        this.isQuizActive = true;
        this.score = 0;
        this.streak = 0;
        this.currentQuestionIndex = 0;
        
        // Select random questions
        this.questions = this.shuffleArray(this.allQuestions).slice(0, this.totalQuestions);
        
        this.updateStats();
        this.totalQuestionsElement.textContent = this.totalQuestions;
        this.showQuestion();
        this.quizModal.style.display = 'block';
        
        // Hide action buttons
        document.getElementById('nextQuestion').style.display = 'none';
        document.getElementById('finishQuiz').style.display = 'none';
        document.getElementById('restartQuiz').style.display = 'none';
        this.quizFeedback.classList.remove('show');
    }
    
    showQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        this.questionText.textContent = question.question;
        this.currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        
        // Generate option buttons
        this.quizOptions.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'quiz-option';
            button.textContent = option;
            button.addEventListener('click', () => this.selectAnswer(option, button));
            this.quizOptions.appendChild(button);
        });
        
        this.quizFeedback.classList.remove('show', 'correct', 'incorrect');
    }
    
    selectAnswer(selectedAnswer, buttonElement) {
        if (!this.isQuizActive) return;
        
        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedAnswer === question.correctAnswer;
        
        // Disable all buttons
        const allButtons = this.quizOptions.querySelectorAll('.quiz-option');
        allButtons.forEach(btn => {
            btn.style.pointerEvents = 'none';
            if (btn.textContent === question.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn === buttonElement && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // Update score and streak
        if (isCorrect) {
            this.score += 10;
            this.streak++;
            this.soundSystem.playQuizCorrect();
            if (this.streak >= 3) {
                this.score += 5; // Bonus for streak
                this.soundSystem.playSuccessSound();
            }
        } else {
            this.streak = 0;
            this.soundSystem.playQuizIncorrect();
        }
        
        this.updateStats();
        this.showFeedback(isCorrect, question.explanation);
        
        // Show appropriate button
        if (this.currentQuestionIndex < this.questions.length - 1) {
            document.getElementById('nextQuestion').style.display = 'block';
        } else {
            document.getElementById('finishQuiz').style.display = 'block';
        }
    }
    
    showFeedback(isCorrect, explanation) {
        this.quizFeedback.className = `quiz-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
        this.quizFeedback.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 10px;">
                ${isCorrect ? '🎉 Correct!' : '❌ Incorrect'}
            </div>
            <div>${explanation}</div>
        `;
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        this.showQuestion();
        document.getElementById('nextQuestion').style.display = 'none';
    }
    
    finishQuiz() {
        this.isQuizActive = false;
        const percentage = Math.round((this.score / (this.totalQuestions * 10)) * 100);
        
        let message = '';
        if (percentage >= 90) {
            message = '🏆 Outstanding! You\'re a chemistry master!';
            ElementAnimations.addFireworkEffect();
        } else if (percentage >= 70) {
            message = '🎉 Great job! You know your elements well!';
        } else if (percentage >= 50) {
            message = '👍 Good effort! Keep studying those elements!';
        } else {
            message = '📚 Time to hit the books! Practice makes perfect!';
        }
        
        this.quizFeedback.className = 'quiz-feedback show correct';
        this.quizFeedback.innerHTML = `
            <div style="font-size: 1.3em; font-weight: bold; margin-bottom: 15px;">
                Quiz Complete!
            </div>
            <div style="margin-bottom: 10px;">
                Final Score: ${this.score} points (${percentage}%)
            </div>
            <div style="margin-bottom: 15px;">
                ${message}
            </div>
        `;
        
        document.getElementById('finishQuiz').style.display = 'none';
        document.getElementById('restartQuiz').style.display = 'block';
    }
    
    updateStats() {
        this.scoreElement.textContent = this.score;
        this.streakElement.textContent = this.streak;
    }
    
    closeQuiz() {
        this.isQuizActive = false;
        this.quizModal.style.display = 'none';
    }
}

// Initialize quiz system and add quiz button
document.addEventListener('DOMContentLoaded', () => {
    // Create quiz button
    const quizButton = document.createElement('button');
    quizButton.textContent = '🧪 Quiz Challenge';
    quizButton.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        padding: 12px 20px;
        background: linear-gradient(135deg, #ff6b6b, #feca57);
        color: white;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    quizButton.addEventListener('mouseenter', () => {
        quizButton.style.transform = 'translateY(-2px)';
        quizButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    
    quizButton.addEventListener('mouseleave', () => {
        quizButton.style.transform = 'translateY(0)';
        quizButton.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    });
    
    document.body.appendChild(quizButton);
    
    // Initialize quiz system
    const elementQuiz = new ElementQuiz(periodicTable.soundSystem);
    quizButton.addEventListener('click', () => elementQuiz.startQuiz());
});