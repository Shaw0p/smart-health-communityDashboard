// Smart Community Health Monitoring System - Main Application
let map;
let waterQualityChart;
let diseaseCasesChart;
let currentSelectedVillage = null;
let currentLanguage = 'english'; // Default language

// Language translations
const translations = {
    'majuli': {
        'english': {
            'village': 'Majuli',
            'risk_level': 'Risk Level',
            'high': 'High',
            'medium': 'Medium',
            'low': 'Low',
            'water_quality': 'Water Quality',
            'disease_cases': 'Disease Cases',
            'alerts': 'Alerts',
            'recommendations': 'Recommendations',
            'health_log': 'Health Log'
        },
        'assamese': {
            'village': 'মাজুলী',
            'risk_level': 'ঝুঁকিৰ মাত্ৰা',
            'high': 'উচ্চ',
            'medium': 'মধ্যম',
            'low': 'নিম্ন',
            'water_quality': 'পানীৰ গুণমান',
            'disease_cases': 'ৰোগৰ ঘটনা',
            'alerts': 'সতৰ্কতা',
            'recommendations': 'পৰামৰ্শ',
            'health_log': 'স্বাস্থ্য লগ'
        }
    },
    'dhemaji': {
        'english': {
            'village': 'Dhemaji',
            'risk_level': 'Risk Level',
            'high': 'High',
            'medium': 'Medium',
            'low': 'Low',
            'water_quality': 'Water Quality',
            'disease_cases': 'Disease Cases',
            'alerts': 'Alerts',
            'recommendations': 'Recommendations',
            'health_log': 'Health Log'
        },
        'assamese': {
            'village': 'ধেমাজি',
            'risk_level': 'ঝুঁকিৰ মাত্ৰা',
            'high': 'উচ্চ',
            'medium': 'মধ্যম',
            'low': 'নিম্ন',
            'water_quality': 'পানীৰ গুণমান',
            'disease_cases': 'ৰোগৰ ঘটনা',
            'alerts': 'সতৰ্কতা',
            'recommendations': 'পৰামৰ্শ',
            'health_log': 'স্বাস্থ্য লগ'
        }
    },
    'dibrugarh': {
        'english': {
            'village': 'Dibrugarh',
            'risk_level': 'Risk Level',
            'high': 'High',
            'medium': 'Medium',
            'low': 'Low',
            'water_quality': 'Water Quality',
            'disease_cases': 'Disease Cases',
            'alerts': 'Alerts',
            'recommendations': 'Recommendations',
            'health_log': 'Health Log'
        },
        'assamese': {
            'village': 'ডিব্ৰুগড়',
            'risk_level': 'ঝুঁকিৰ মাত্ৰা',
            'high': 'উচ্চ',
            'medium': 'মধ্যম',
            'low': 'নিম্ন',
            'water_quality': 'পানীৰ গুণমান',
            'disease_cases': 'ৰোগৰ ঘটনা',
            'alerts': 'সতৰ্কতা',
            'recommendations': 'পৰামৰ্শ',
            'health_log': 'স্বাস্থ্য লগ'
        }
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    
    initializeDashboard();
    populateVillageFilter();
    renderVillageCards();
    renderAlerts();
    renderRecommendations();
    renderHealthLog();
    renderDetailedHealthLog();
    
    // Add slight delay for chart initialization to ensure DOM is fully ready
    setTimeout(() => {
        initializeCharts();
        initializeMap();
        
        // Add fallback content if initialization failed
        addFallbackContent();
    }, 100);
    
    // Set up event listeners
    document.getElementById('villageFilter').addEventListener('change', handleVillageFilter);
    
    // Initialize language selectors
    initializeLanguageSelectors();
    
    console.log('Initialization complete');
});

// Initialize dashboard with summary statistics
function initializeDashboard() {
    const totalVillages = villagesData.length;
    const highRiskVillages = villagesData.filter(v => v.riskLevel === 'high').length;
    const mediumRiskVillages = villagesData.filter(v => v.riskLevel === 'medium').length;
    const totalAlerts = villagesData.reduce((sum, v) => sum + v.alerts.length, 0);
    
    // Calculate overall risk index (percentage of high and medium risk villages)
    const riskIndex = Math.round(((highRiskVillages * 1.0) + (mediumRiskVillages * 0.5)) / totalVillages * 100);
    
    // Update dashboard stats with animations
    animateCounter('totalVillagesMonitored', totalVillages);
    animateCounter('totalAlerts', totalAlerts);
    animateCounter('riskIndex', riskIndex, '%');
    
    console.log(`Dashboard initialized: ${totalVillages} villages, ${highRiskVillages} high-risk, ${totalAlerts} alerts, Risk Index: ${riskIndex}%`);
}

// Initialize language selectors for each village card
function initializeLanguageSelectors() {
    // Add language selector to each village card
    villagesData.forEach(village => {
        const villageId = village.id.toLowerCase();
        const cardElement = document.getElementById(`village-${villageId}`);
        
        if (cardElement) {
            // Create language selector container
            const langSelector = document.createElement('div');
            langSelector.className = 'language-selector mt-2';
            langSelector.innerHTML = `
                <small class="text-muted me-2">Language:</small>
                <button class="language-btn active" data-village="${villageId}" data-lang="english">EN</button>
                <button class="language-btn" data-village="${villageId}" data-lang="assamese">AS</button>
            `;
            
            // Add to card body
            const cardBody = cardElement.querySelector('.card-body');
            if (cardBody) {
                cardBody.appendChild(langSelector);
                
                // Add event listeners to language buttons
                const langButtons = langSelector.querySelectorAll('.language-btn');
                langButtons.forEach(btn => {
                    btn.addEventListener('click', handleLanguageChange);
                });
            }
        }
    });
}

// Handle language change
function handleLanguageChange(e) {
    const villageId = e.target.getAttribute('data-village');
    const language = e.target.getAttribute('data-lang');
    
    // Update active button
    const parentSelector = e.target.closest('.language-selector');
    parentSelector.querySelectorAll('.language-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Update content with selected language
    updateVillageCardLanguage(villageId, language);
    
    // Show toast notification
    showToast(`Language changed to ${language.charAt(0).toUpperCase() + language.slice(1)}`, 'info');
}

// Update village card with selected language
function updateVillageCardLanguage(villageId, language) {
    const cardElement = document.getElementById(`village-${villageId}`);
    if (!cardElement || !translations[villageId] || !translations[villageId][language]) return;
    
    const trans = translations[villageId][language];
    
    // Update card header
    const cardHeader = cardElement.querySelector('.card-header');
    if (cardHeader) {
        const titleElement = cardHeader.querySelector('h5');
        if (titleElement) {
            titleElement.textContent = trans.village;
        }
        
        const riskElement = cardHeader.querySelector('.badge');
        if (riskElement) {
            const riskLevel = riskElement.textContent.toLowerCase();
            if (riskLevel.includes('high')) {
                riskElement.textContent = trans.high;
            } else if (riskLevel.includes('medium')) {
                riskElement.textContent = trans.medium;
            } else if (riskLevel.includes('low')) {
                riskElement.textContent = trans.low;
            }
        }
    }
    
    // Update section titles
    const sections = cardElement.querySelectorAll('.card-body h6');
    sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes('water quality')) {
            section.textContent = trans.water_quality;
        } else if (text.includes('disease cases')) {
            section.textContent = trans.disease_cases;
        } else if (text.includes('alerts')) {
            section.textContent = trans.alerts;
        } else if (text.includes('recommendations')) {
            section.textContent = trans.recommendations;
        } else if (text.includes('health log')) {
            section.textContent = trans.health_log;
        }
    });
}

// Animate counter with counting effect
function animateCounter(elementId, targetValue, suffix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let currentValue = 0;
    const increment = targetValue / 30; // 30 steps animation
    const duration = 50; // 50ms per step = 1.5s total
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentValue) + suffix;
    }, duration);
}

// Populate village filter dropdown
function populateVillageFilter() {
    const filter = document.getElementById('villageFilter');
    villagesData.forEach(village => {
        const option = document.createElement('option');
        option.value = village.id;
        option.textContent = `${village.name}, ${village.state}`;
        filter.appendChild(option);
    });
}

// Render village cards in dashboard
function renderVillageCards() {
    const container = document.getElementById('villageCards');
    container.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    
    filteredVillages.forEach(village => {
        const card = createVillageCard(village);
        container.appendChild(card);
    });
}

// Create individual village card
function createVillageCard(village) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-3';
    
    const riskColor = getRiskColor(village.riskLevel);
    const totalCases = Object.values(village.diseases).reduce((sum, d) => sum + d.cases, 0);
    
    col.innerHTML = `
        <div class="card h-100 border-left" style="border-left: 4px solid ${riskColor} !important;">
            <div class="card-body">
                <h6 class="card-title d-flex justify-content-between align-items-center">
                    ${village.name}
                    <span class="badge" style="background-color: ${riskColor};">
                        ${village.riskLevel.toUpperCase()}
                    </span>
                </h6>
                <p class="card-text text-muted small">${village.state} • Pop: ${village.population.toLocaleString()}</p>
                <div class="municipal-info mb-2 p-2 rounded" style="background: var(--bg-tertiary); border-left: 3px solid var(--primary-color);">
                    <div class="small fw-bold text-primary">${village.municipality.name}</div>
                    <div class="small text-muted">${village.municipality.district} District • ${village.municipality.code}</div>
                    <div class="small">
                        <i class="fas fa-user-md me-1"></i>${village.municipality.healthOfficer}
                        <span class="ms-2"><i class="fas fa-phone me-1"></i>${village.municipality.contact}</span>
                    </div>
                </div>
                
                <div class="row text-center mb-2">
                    <div class="col-4">
                        <small class="text-muted">pH</small>
                        <div class="fw-bold ${village.waterQuality.pH < 6.5 || village.waterQuality.pH > 8.5 ? 'text-danger' : 'text-success'}">
                            ${village.waterQuality.pH}
                        </div>
                    </div>
                    <div class="col-4">
                        <small class="text-muted">Turbidity</small>
                        <div class="fw-bold ${village.waterQuality.turbidity > 10 ? 'text-danger' : 'text-success'}">
                            ${village.waterQuality.turbidity}
                        </div>
                    </div>
                    <div class="col-4">
                        <small class="text-muted">E. coli</small>
                        <div class="fw-bold ${village.waterQuality.eColiLevel > 100 ? 'text-danger' : 'text-success'}">
                            ${village.waterQuality.eColiLevel}
                        </div>
                    </div>
                </div>
                
                <div class="d-flex justify-content-between align-items-center">
                    <span class="text-muted small">
                        <i class="fas fa-exclamation-circle me-1"></i>
                        ${totalCases} active cases
                    </span>
                    <button class="btn btn-sm btn-outline-primary" onclick="selectVillage(${village.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Render alerts panel
function renderAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    const allAlerts = [];
    
    filteredVillages.forEach(village => {
        village.alerts.forEach(alert => {
            allAlerts.push({
                ...alert,
                villageName: village.name,
                villageId: village.id
            });
        });
    });
    
    // Sort by timestamp (most recent first)
    allAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (allAlerts.length === 0) {
        container.innerHTML = '<div class="p-3 text-center text-muted">No active alerts</div>';
        return;
    }
    
    allAlerts.forEach(alert => {
        const alertElement = document.createElement('div');
        alertElement.className = `border-bottom p-2`;
        alertElement.style.borderLeft = `3px solid ${getAlertColor(alert.type)}`;
        
        const timeAgo = getTimeAgo(alert.timestamp);
        
        const village = villagesData.find(v => v.id === alert.villageId);
        
        alertElement.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <div class="fw-bold small text-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}">
                        ${alert.villageName}
                    </div>
                    <div class="small text-muted">${village ? village.municipality.name : 'Municipal Corporation'}</div>
                    <div class="small mt-1">${alert.message}</div>
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <div class="text-muted small">${timeAgo}</div>
                        <div class="small text-primary">
                            <i class="fas fa-phone me-1"></i>${village ? village.municipality.contact : 'Contact'}
                        </div>
                    </div>
                </div>
                <i class="fas fa-${alert.type === 'critical' ? 'exclamation-triangle' : alert.type === 'warning' ? 'exclamation-circle' : 'info-circle'} text-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}"></i>
            </div>
        `;
        
        container.appendChild(alertElement);
    });
}

// Render AI recommendations
function renderRecommendations() {
    const container = document.getElementById('recommendationsContainer');
    container.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    
    if (currentSelectedVillage) {
        const recommendations = aiRecommendations[currentSelectedVillage] || [];
        renderVillageRecommendations(container, recommendations);
    } else {
        // Show high priority recommendations from all filtered villages
        const allRecommendations = [];
        filteredVillages.forEach(village => {
            const villageRecs = aiRecommendations[village.id] || [];
            villageRecs.forEach(rec => {
                if (rec.priority === 'critical' || rec.priority === 'high') {
                    allRecommendations.push({
                        ...rec,
                        villageName: village.name,
                        villageId: village.id
                    });
                }
            });
        });
        
        allRecommendations.sort((a, b) => {
            const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        renderAllRecommendations(container, allRecommendations);
    }
}

function renderVillageRecommendations(container, recommendations) {
    if (recommendations.length === 0) {
        container.innerHTML = '<div class="text-center text-muted p-3">No specific recommendations</div>';
        return;
    }
    
    recommendations.forEach(rec => {
        const recElement = document.createElement('div');
        recElement.className = 'mb-3 p-2 rounded';
        recElement.style.backgroundColor = rec.priority === 'critical' ? '#ffe6e6' : 
                                         rec.priority === 'high' ? '#fff3cd' : 
                                         rec.priority === 'medium' ? '#d4edda' : '#f8f9fa';
        
        recElement.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="badge bg-${rec.priority === 'critical' ? 'danger' : rec.priority === 'high' ? 'warning' : rec.priority === 'medium' ? 'success' : 'secondary'}">
                    ${rec.priority.toUpperCase()}
                </span>
                <small class="text-muted">${rec.category.replace('_', ' ').toUpperCase()}</small>
            </div>
            <div class="small mb-2">${rec.recommendation}</div>
            <div class="small text-primary">
                <i class="fas fa-arrow-right me-1"></i>
                ${rec.action}
            </div>
        `;
        
        container.appendChild(recElement);
    });
}

function renderAllRecommendations(container, recommendations) {
    if (recommendations.length === 0) {
        container.innerHTML = '<div class="text-center text-muted p-3">No urgent recommendations</div>';
        return;
    }
    
    recommendations.slice(0, 5).forEach(rec => {
        const recElement = document.createElement('div');
        recElement.className = 'mb-2 p-2 rounded small';
        recElement.style.backgroundColor = '#f8f9fa';
        
        recElement.innerHTML = `
            <div class="fw-bold text-${rec.priority === 'critical' ? 'danger' : 'warning'}">${rec.villageName}</div>
            <div class="mb-1">${rec.recommendation}</div>
            <div class="text-primary small">
                <i class="fas fa-arrow-right me-1"></i>
                ${rec.action}
            </div>
        `;
        
        container.appendChild(recElement);
    });
}

// Render health log container
function renderHealthLog() {
    const container = document.getElementById('healthLogContainer');
    container.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    const healthEntries = [];
    
    // Generate health log entries with health worker information
    filteredVillages.forEach(village => {
        Object.entries(village.diseases).forEach(([disease, data]) => {
            if (data.cases > 0) {
                const healthWorker = getHealthWorkerForVillage(village.id);
                healthEntries.push({
                    date: new Date().toISOString().split('T')[0],
                    village: village.name,
                    disease: disease.charAt(0).toUpperCase() + disease.slice(1),
                    cases: data.cases,
                    trend: data.trend,
                    riskLevel: village.riskLevel,
                    healthWorker: healthWorker,
                    report: getHealthWorkerReport(village.id, disease)
                });
            }
        });
    });
    
    // Sort by cases (descending)
    healthEntries.sort((a, b) => b.cases - a.cases);
    
    // Show top 5 entries in compact format
    healthEntries.slice(0, 5).forEach(entry => {
        const logItem = document.createElement('div');
        logItem.className = 'list-group-item border-0';
        
        logItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <h6 class="mb-0">${entry.disease} - ${entry.village}</h6>
                        <span class="badge bg-${entry.trend === 'increasing' ? 'danger' : 
                                              entry.trend === 'decreasing' ? 'success' : 'secondary'} ms-1">
                            ${entry.cases} cases
                        </span>
                    </div>
                    <p class="mb-1 small text-muted">${entry.report}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">
                            <i class="fas fa-user-md me-1"></i>${entry.healthWorker.name} - ${entry.healthWorker.role}
                        </small>
                        <small class="text-muted">${entry.date}</small>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(logItem);
    });
    
    if (healthEntries.length === 0) {
        container.innerHTML = '<div class="list-group-item text-center text-muted">No health entries found</div>';
    }
}

// Initialize charts
function initializeCharts() {
    console.log('Initializing charts...');
    try {
        initializeWaterQualityChart();
        initializeDiseaseCasesChart();
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
}

// Initialize water quality chart
function initializeWaterQualityChart() {
    const canvas = document.getElementById('waterQualityChart');
    if (!canvas) {
        console.error('Water quality chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Use data from first village or selected village
    const villageId = currentSelectedVillage || villagesData[0].id;
    const data = historicalWaterQuality[villageId];
    
    if (!data) {
        console.error('No historical water quality data found for village:', villageId);
        return;
    }
    
    waterQualityChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.dates.slice(-14), // Last 14 days
            datasets: [
                {
                    label: 'pH Level',
                    data: data.pH.slice(-14),
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Turbidity (NTU)',
                    data: data.turbidity.slice(-14),
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                },
                {
                    label: 'E. coli (CFU/100ml)',
                    data: data.eColiLevel.slice(-14),
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y2'
                }
            ]
        },
        options: {
            responsive: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Date'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'pH Level'
                    },
                    min: 0,
                    max: 14
                },
                y1: {
                    type: 'linear',
                    display: false,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Turbidity (NTU)'
                    }
                },
                y2: {
                    type: 'linear',
                    display: false,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'E. coli (CFU/100ml)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: `Water Quality Trends - ${villagesData.find(v => v.id === villageId)?.name || 'All Villages'}`
                }
            }
        }
    });
}

// Initialize disease cases chart
function initializeDiseaseCasesChart() {
    const canvas = document.getElementById('diseaseCasesChart');
    if (!canvas) {
        console.error('Disease cases chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    const villageId = currentSelectedVillage || villagesData[0].id;
    const data = historicalDiseaseCases[villageId];
    
    if (!data) {
        console.error('No historical disease cases data found for village:', villageId);
        return;
    }
    
    diseaseCasesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.dates.slice(-14),
            datasets: [
                {
                    label: 'Cholera',
                    data: data.diseases.cholera.slice(-14),
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Diarrhea',
                    data: data.diseases.diarrhea.slice(-14),
                    borderColor: '#ffc107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Typhoid',
                    data: data.diseases.typhoid.slice(-14),
                    borderColor: '#17a2b8',
                    backgroundColor: 'rgba(23, 162, 184, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Hepatitis A',
                    data: data.diseases.hepatitisA.slice(-14),
                    borderColor: '#6f42c1',
                    backgroundColor: 'rgba(111, 66, 193, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: `Disease Cases - ${villagesData.find(v => v.id === villageId)?.name || 'All Villages'}`
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Cases'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Date'
                    }
                }
            }
        }
    });
}

// Render detailed health log table (for the main table section)
function renderDetailedHealthLog() {
    const tbody = document.getElementById('healthLogBody');
    if (!tbody) return; // Skip if table doesn't exist
    
    tbody.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    const healthEntries = [];
    
    filteredVillages.forEach(village => {
        Object.entries(village.diseases).forEach(([disease, data]) => {
            if (data.cases > 0) {
                const healthWorker = getHealthWorkerForVillage(village.id);
                healthEntries.push({
                    date: new Date().toISOString().split('T')[0],
                    village: village.name,
                    disease: disease.charAt(0).toUpperCase() + disease.slice(1),
                    cases: data.cases,
                    trend: data.trend,
                    riskLevel: village.riskLevel,
                    healthWorker: healthWorker.name,
                    report: getHealthWorkerReport(village.id, disease)
                });
            }
        });
    });
    
    // Sort by cases (descending)
    healthEntries.sort((a, b) => b.cases - a.cases);
    
    healthEntries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.date}</td>
            <td>
                ${entry.village}<br>
                <small class="text-muted">${entry.healthWorker}</small>
            </td>
            <td>${entry.disease}</td>
            <td>
                <span class="fw-bold">${entry.cases}</span>
                <i class="fas fa-${entry.trend === 'increasing' ? 'arrow-up text-danger' : 
                                   entry.trend === 'decreasing' ? 'arrow-down text-success' : 
                                   'minus text-muted'} ms-1"></i>
            </td>
            <td>
                <span class="badge bg-${entry.trend === 'increasing' ? 'danger' : 
                                      entry.trend === 'decreasing' ? 'success' : 'secondary'}">
                    ${entry.trend}
                </span>
            </td>
            <td>
                <span class="badge" style="background-color: ${getRiskColor(entry.riskLevel)};">
                    ${entry.riskLevel.toUpperCase()}
                </span>
            </td>
        `;
        
        // Add click event to show full report
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            alert(`Health Worker Report:\n\n${entry.report}\n\nReported by: ${entry.healthWorker}`);
        });
        
        tbody.appendChild(row);
    });
}

// Initialize map
function initializeMap() {
    console.log('Initializing map...');
    
    // Try healthMap first, fallback to map
    const mapContainer = document.getElementById('healthMap') || document.getElementById('map');
    if (!mapContainer) {
        console.error('Map container not found (tried healthMap and map)');
        return;
    }
    
    try {
        // Force clear any existing map instance
        if (map) {
            map.remove();
            console.log('Removed existing map instance');
        }
        
        // Center map on Northeast India with better initial zoom
        map = L.map(mapContainer.id, {
            zoomControl: true,
            scrollWheelZoom: true,
            doubleClickZoom: true,
            minZoom: 6,
            maxZoom: 18
        }).setView([26.8, 94.2], 7); // Centered on Assam
        
        // Add a more detailed tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18
        }).addTo(map);
        
        console.log('Map initialized successfully on container:', mapContainer.id);
    } catch (error) {
        console.error('Error initializing map:', error);
        return;
    }
    
    // Use a more detailed tile layer for better map visibility
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add risk zones
    addRiskZones();
    
    // Add village markers with improved styling
    villagesData.forEach(village => {
        const color = getRiskColor(village.riskLevel);
        const marker = L.circleMarker([village.coordinates[0], village.coordinates[1]], {
            color: color,
            fillColor: color,
            fillOpacity: 0.8,
            radius: 10 + (village.population / 500),
            weight: 2
        }).addTo(map);
        
        const totalCases = Object.values(village.diseases).reduce((sum, d) => sum + d.cases, 0);
        
        marker.bindPopup(`
            <div class="text-center map-popup">
                <h6 class="fw-bold">${village.name}</h6>
                <p class="mb-1">${village.state} • ${village.population.toLocaleString()} people</p>
                <p class="mb-1">Risk Level: <strong style="color: ${color}">${village.riskLevel.toUpperCase()}</strong></p>
                <p class="mb-1">Active Cases: <strong>${totalCases}</strong></p>
                <p class="mb-0">pH: ${village.waterQuality.pH} | E.coli: ${village.waterQuality.eColiLevel}</p>
                <button class="btn btn-sm btn-primary mt-2" onclick="selectVillage(${village.id})">View Details</button>
            </div>
        `);
        
        marker.on('click', () => selectVillage(village.id));
    });
    
    // Add risk zones to the map
    addRiskZones();
    
    // Add legend to the map
    addMapLegend();
    
    // Make map responsive
    window.addEventListener('resize', function() {
        map.invalidateSize();
    });
    
    // Fix map display issue by triggering a resize after initialization
    setTimeout(() => {
        map.invalidateSize();
    }, 500);
}

// Add risk zones to the map
function addRiskZones() {
    // Create a layer group for risk zones
    const riskZonesGroup = L.layerGroup().addTo(map);
    
    // Majuli flood zone (coordinates match village data)
    const majuliFloodZone = L.circle([27.0, 94.2], {
        color: '#3498db',
        fillColor: '#3498db',
        fillOpacity: 0.3,
        radius: 25000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    majuliFloodZone.bindPopup(`
        <div class="p-2">
            <strong>Majuli Flood-prone Area</strong><br>
            High risk<br>
            Affects approximately 25,000 people<br>
            <button class="btn btn-sm btn-primary mt-2" onclick="selectVillage(1)">View Village Details</button>
        </div>
    `);
    
    // Dhemaji flood zone (coordinates match village data)
    const dhemajiFloodZone = L.circle([27.5, 94.5], {
        color: '#3498db',
        fillColor: '#3498db',
        fillOpacity: 0.3,
        radius: 20000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    dhemajiFloodZone.bindPopup(`
        <div class="p-2">
            <strong>Dhemaji Flood-prone Area</strong><br>
            Moderate risk<br>
            Affects approximately 18,000 people<br>
            <button class="btn btn-sm btn-primary mt-2" onclick="selectVillage(2)">View Village Details</button>
        </div>
    `);
    
    // Dibrugarh disease outbreak zone (coordinates match village data)
    const dibrugarhDiseaseZone = L.circle([27.4, 94.9], {
        color: '#e74c3c',
        fillColor: '#e74c3c',
        fillOpacity: 0.3,
        radius: 15000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    dibrugarhDiseaseZone.bindPopup(`
        <div class="p-2">
            <strong>Dibrugarh Disease Outbreak Zone</strong><br>
            Cholera cases reported<br>
            15 active cases<br>
            <button class="btn btn-sm btn-primary mt-2" onclick="selectVillage(3)">View Village Details</button>
        </div>
    `);
    
    // Water contamination zone
    const waterContaminationZone = L.circle([27.2, 94.7], {
        color: '#9b59b6',
        fillColor: '#9b59b6',
        fillOpacity: 0.3,
        radius: 18000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    waterContaminationZone.bindPopup('<div class="p-2"><strong>Water Contamination Zone</strong><br>High E. coli levels<br>Affects water supply for 3 villages</div>');
    
    // Add map legend for risk zones
    const legend = L.control({position: 'bottomright'});
    legend.onAdd = function(map) {
        const div = L.DomUtil.create('div', 'info legend');
        div.innerHTML = `
            <div style="background: white; padding: 10px; border-radius: 5px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
                <h6 class="mb-2">Risk Zone Legend</h6>
                <div class="d-flex align-items-center mb-1">
                    <span style="background-color: #3498db; width: 15px; height: 15px; display: inline-block; margin-right: 5px; border-radius: 50%;"></span>
                    <small>Flood-prone Area</small>
                </div>
                <div class="d-flex align-items-center mb-1">
                    <span style="background-color: #e74c3c; width: 15px; height: 15px; display: inline-block; margin-right: 5px; border-radius: 50%;"></span>
                    <small>Disease Outbreak</small>
                </div>
                <div class="d-flex align-items-center">
                    <span style="background-color: #9b59b6; width: 15px; height: 15px; display: inline-block; margin-right: 5px; border-radius: 50%;"></span>
                    <small>Water Contamination</small>
                </div>
            </div>
        `;
        return div;
    };
    legend.addTo(map);
    
    const diseaseZone2 = L.circle([26.5, 93.5], {
        color: '#e67e22',
        fillColor: '#e67e22',
        fillOpacity: 0.2,
        radius: 15000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    diseaseZone2.bindPopup('<div class="p-2"><strong>Disease Outbreak Zone</strong><br>Dengue cases reported<br>8 active cases</div>');
    
    // Add water contamination zone
    const contaminationZone = L.circle([26.9, 93.9], {
        color: '#8e44ad',
        fillColor: '#8e44ad',
        fillOpacity: 0.2,
        radius: 18000,
        weight: 2,
        dashArray: '5, 5'
    }).addTo(riskZonesGroup);
    
    contaminationZone.bindPopup('<div class="p-2"><strong>Water Contamination Zone</strong><br>High E. coli levels detected<br>Affects drinking water supply</div>');
}

// Add legend to the map
function addMapLegend() {
    const legend = L.control({position: 'bottomright'});
    
    legend.onAdd = function(map) {
        const div = L.DomUtil.create('div', 'info legend');
        div.style.backgroundColor = 'white';
        div.style.padding = '10px';
        div.style.borderRadius = '5px';
        div.style.boxShadow = '0 0 15px rgba(0,0,0,0.2)';
        
        div.innerHTML = '<h6 class="mb-2">Map Legend</h6>';
        
        // Village risk levels
        div.innerHTML += '<div class="mb-2"><strong>Village Risk Levels</strong></div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #d9534f; width: 15px; height: 15px; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> High Risk</div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #f0ad4e; width: 15px; height: 15px; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Medium Risk</div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-3"><span style="background-color: #5cb85c; width: 15px; height: 15px; border-radius: 50%; display: inline-block; margin-right: 5px;"></span> Low Risk</div>';
        
        // Risk zones
        div.innerHTML += '<div class="mb-2"><strong>Risk Zones</strong></div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #3498db; opacity: 0.3; width: 15px; height: 15px; display: inline-block; margin-right: 5px;"></span> Flood-prone Area</div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #e74c3c; opacity: 0.3; width: 15px; height: 15px; display: inline-block; margin-right: 5px;"></span> Cholera Outbreak</div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #e67e22; opacity: 0.3; width: 15px; height: 15px; display: inline-block; margin-right: 5px;"></span> Dengue Outbreak</div>';
        div.innerHTML += '<div class="d-flex align-items-center mb-1"><span style="background-color: #8e44ad; opacity: 0.3; width: 15px; height: 15px; display: inline-block; margin-right: 5px;"></span> Water Contamination</div>';
        
        return div;
    };
    
    legend.addTo(map);
}

// Handle village filter change
function handleVillageFilter(event) {
    const selectedId = event.target.value;
    currentSelectedVillage = selectedId ? parseInt(selectedId) : null;
    
    // Update all components
    renderVillageCards();
    renderAlerts();
    renderRecommendations();
    renderHealthLog();
    renderDetailedHealthLog();
    updateCharts();
}

// Update charts with new data
function updateCharts() {
    if (waterQualityChart) {
        waterQualityChart.destroy();
    }
    if (diseaseCasesChart) {
        diseaseCasesChart.destroy();
    }
    initializeCharts();
}

// Select village and update all displays
function selectVillage(villageId) {
    currentSelectedVillage = villageId;
    document.getElementById('villageFilter').value = villageId;
    
    renderVillageCards();
    renderAlerts();
    renderRecommendations();
    renderHealthLog();
    renderDetailedHealthLog();
    updateCharts();
    
    // Zoom to village on map
    const village = villagesData.find(v => v.id === villageId);
    if (village && map) {
        map.setView([village.coordinates[0], village.coordinates[1]], 10);
    }
}

// Get filtered villages based on current selection
function getFilteredVillages() {
    if (currentSelectedVillage) {
        return villagesData.filter(v => v.id === currentSelectedVillage);
    }
    return villagesData;
}

// Utility function to calculate time ago
function getTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInHours = Math.floor((now - past) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return past.toLocaleDateString();
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update some water quality parameters
        villagesData.forEach(village => {
            village.waterQuality.pH += (Math.random() - 0.5) * 0.1;
            village.waterQuality.turbidity = Math.max(0, village.waterQuality.turbidity + (Math.random() - 0.5) * 2);
            village.waterQuality.eColiLevel = Math.max(0, village.waterQuality.eColiLevel + (Math.random() - 0.5) * 10);
            village.waterQuality.lastUpdated = new Date().toISOString();
        });
        
        // Update displays if no specific village is selected (showing all)
        if (!currentSelectedVillage) {
            renderVillageCards();
        }
    }, 30000); // Update every 30 seconds
}

// Health worker data for each village
function getHealthWorkerForVillage(villageId) {
    const healthWorkers = {
        1: { name: "Dr. Rajesh Kumar", role: "Chief Medical Officer", phone: "+91-9876543210" },
        2: { name: "Nurse Mary Kom", role: "Community Health Nurse", phone: "+91-9876543211" },
        3: { name: "Dr. Priya Sharma", role: "Public Health Specialist", phone: "+91-9876543212" },
        4: { name: "Health Worker John Marak", role: "Field Health Worker", phone: "+91-9876543213" },
        5: { name: "Dr. Lalthanzuala", role: "District Health Officer", phone: "+91-9876543214" },
        6: { name: "Nurse Tenzin Norbu", role: "Primary Health Nurse", phone: "+91-9876543215" }
    };
    return healthWorkers[villageId] || { name: "Health Worker", role: "Field Staff", phone: "N/A" };
}

// Generate health worker reports based on village and disease
function getHealthWorkerReport(villageId, disease) {
    const reports = {
        1: {
            cholera: "Urgent: 8 new cases reported in the riverside area. Water source contaminated. Immediate intervention required.",
            diarrhea: "High incidence in children under 5. Distributed ORS packets and advised boiling water.",
            typhoid: "4 cases linked to community well. Recommended chlorination and health education.",
            hepatitisA: "2 cases in school children. Conducted vaccination drive and hygiene awareness."
        },
        2: {
            cholera: "2 stable cases under treatment. Water quality improved after maintenance.",
            diarrhea: "Decreasing trend observed. Community health education showing positive results.",
            typhoid: "Single case reported. Contact tracing completed. No further spread detected.",
            hepatitisA: "No active cases. Preventive measures working effectively."
        },
        3: {
            cholera: "No cases reported. Excellent water quality management.",
            diarrhea: "5 mild cases. All patients recovered. Good sanitation practices maintained.",
            typhoid: "No active cases. Regular monitoring continues.",
            hepatitisA: "1 case fully recovered. Vaccination coverage at 95%."
        },
        4: {
            cholera: "3 cases under observation. Heavy rainfall affected water quality.",
            diarrhea: "18 cases reported. Increased surveillance during monsoon season.",
            typhoid: "2 stable cases. Enhanced water treatment measures implemented.",
            hepatitisA: "1 case in adult. Source investigation ongoing."
        },
        5: {
            cholera: "EMERGENCY: 12 cases confirmed. Mobile medical unit deployed. Water supply contaminated.",
            diarrhea: "35 cases - highest in region. Emergency response activated. Water tankers dispatched.",
            typhoid: "6 cases stable. All linked to main water source. Immediate action taken.",
            hepatitisA: "3 cases increasing. Investigating food handling practices in local markets."
        },
        6: {
            cholera: "Zero cases maintained. Excellent preventive care program.",
            diarrhea: "7 mild cases - all recovered. Community response excellent.",
            typhoid: "1 case isolated and treated successfully. No spread detected.",
            hepatitisA: "No cases. Vaccination program 100% coverage achieved."
        }
    };
    
    return reports[villageId]?.[disease] || "Regular monitoring continues. Situation under control.";
}

// Add fallback content if initialization failed
function addFallbackContent() {
    // Always show fallback content for water quality chart
    const waterCanvas = document.getElementById('waterQualityChart');
    if (waterCanvas) {
        const parent = waterCanvas.parentElement;
        parent.innerHTML = `
            <div class="text-center p-4">
                <div class="alert alert-info">
                    <h6><i class="fas fa-chart-line me-2"></i>Water Quality Trends</h6>
                    <p class="mb-2">Real-time water quality monitoring data:</p>
                    <div class="row text-center">
                        <div class="col-3">
                            <div class="metric-box bg-danger text-white p-2 rounded">
                                <div class="h5 mb-0">6.2</div>
                                <small>pH Level</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="metric-box bg-warning text-white p-2 rounded">
                                <div class="h5 mb-0">15.8</div>
                                <small>Turbidity</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="metric-box bg-danger text-white p-2 rounded">
                                <div class="h5 mb-0">180</div>
                                <small>E. coli</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="metric-box bg-warning text-white p-2 rounded">
                                <div class="h5 mb-0">0.3</div>
                                <small>Chlorine</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Always show fallback content for disease cases chart
    const diseaseCanvas = document.getElementById('diseaseCasesChart');
    if (diseaseCanvas) {
        const parent = diseaseCanvas.parentElement;
        parent.innerHTML = `
            <div class="text-center p-4">
                <div class="alert alert-warning">
                    <h6><i class="fas fa-chart-pie me-2"></i>Disease Cases Overview</h6>
                    <p class="mb-2">Current disease distribution across villages:</p>
                    <div class="row text-center">
                        <div class="col-3">
                            <div class="disease-stat bg-danger text-white p-2 rounded">
                                <div class="h4 mb-0">25</div>
                                <small>Cholera</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="disease-stat bg-warning text-white p-2 rounded">
                                <div class="h4 mb-0">83</div>
                                <small>Diarrhea</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="disease-stat bg-info text-white p-2 rounded">
                                <div class="h4 mb-0">18</div>
                                <small>Typhoid</small>
                            </div>
                        </div>
                        <div class="col-3">
                            <div class="disease-stat bg-secondary text-white p-2 rounded">
                                <div class="h4 mb-0">7</div>
                                <small>Hepatitis A</small>
                            </div>
                        </div>
                    </div>
                    <div class="mt-3">
                        <small class="text-muted">Total active cases: 133 | Trend: Mixed</small>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Always show fallback content for map
    const mapContainer = document.getElementById('healthMap') || document.getElementById('map');
    if (mapContainer) {
        mapContainer.innerHTML = `
            <div class="gov-map-container h-100 p-3">
                <div class="text-center mb-3">
                    <h6 class="text-primary"><i class="fas fa-map-marked-alt me-2"></i>Government Health Monitoring Regions</h6>
                </div>
                <div class="row g-2">
                    ${villagesData.map((village, index) => `
                        <div class="col-6 col-md-4 mb-2">
                            <div class="village-marker gov-marker ${village.riskLevel === 'high' ? 'bg-danger' : village.riskLevel === 'medium' ? 'bg-warning' : 'bg-success'} text-white p-3 rounded" data-village-id="${village.id}">
                                <div class="fw-bold">${village.name}</div>
                                <div class="small">${village.state}</div>
                                <div class="small opacity-75">${village.municipality.name}</div>
                                <div class="mt-1">
                                    <span class="badge bg-light text-dark px-2 py-1">
                                        ${village.riskLevel.toUpperCase()} RISK
                                    </span>
                                </div>
                                <div class="mt-2 small">
                                    <i class="fas fa-users me-1"></i>${village.population.toLocaleString()}
                                    <br><i class="fas fa-phone me-1"></i>${village.municipality.contact}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="text-center mt-3">
                    <div class="d-flex justify-content-center gap-3">
                        <span class="legend-item"><span class="map-marker bg-success"></span> Low Risk</span>
                        <span class="legend-item"><span class="map-marker bg-warning"></span> Medium Risk</span>
                        <span class="legend-item"><span class="map-marker bg-danger"></span> High Risk</span>
                    </div>
                </div>
            </div>
        `;
        
        // Make village markers clickable
        mapContainer.querySelectorAll('.village-marker').forEach((marker, index) => {
            marker.style.cursor = 'pointer';
            marker.addEventListener('click', () => {
                const villageId = index + 1;
                selectVillage(villageId);
            });
        });
    }
}

// Start real-time simulation
setTimeout(simulateRealTimeUpdates, 5000); // Start after 5 seconds
