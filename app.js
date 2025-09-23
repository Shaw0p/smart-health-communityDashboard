// Smart Community Health Monitoring System - Main Application
let map;
let waterQualityChart;
let diseaseCasesChart;
let currentSelectedVillage = null;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    populateVillageFilter();
    renderVillageCards();
    renderAlerts();
    renderRecommendations();
    renderHealthLog();
    initializeCharts();
    initializeMap();
    
    // Set up event listeners
    document.getElementById('villageFilter').addEventListener('change', handleVillageFilter);
});

// Initialize dashboard with summary statistics
function initializeDashboard() {
    const totalVillages = villagesData.length;
    const highRiskVillages = villagesData.filter(v => v.riskLevel === 'high').length;
    const totalAlerts = villagesData.reduce((sum, v) => sum + v.alerts.length, 0);
    
    console.log(`Dashboard initialized: ${totalVillages} villages, ${highRiskVillages} high-risk, ${totalAlerts} alerts`);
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
        
        alertElement.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <div class="fw-bold small text-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}">
                        ${alert.villageName}
                    </div>
                    <div class="small">${alert.message}</div>
                    <div class="text-muted small">${timeAgo}</div>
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

// Render health log table
function renderHealthLog() {
    const tbody = document.getElementById('healthLogBody');
    tbody.innerHTML = '';
    
    const filteredVillages = getFilteredVillages();
    const healthEntries = [];
    
    filteredVillages.forEach(village => {
        Object.entries(village.diseases).forEach(([disease, data]) => {
            if (data.cases > 0) {
                healthEntries.push({
                    date: new Date().toISOString().split('T')[0],
                    village: village.name,
                    disease: disease.charAt(0).toUpperCase() + disease.slice(1),
                    cases: data.cases,
                    trend: data.trend,
                    riskLevel: village.riskLevel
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
            <td>${entry.village}</td>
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
        tbody.appendChild(row);
    });
}

// Initialize charts
function initializeCharts() {
    initializeWaterQualityChart();
    initializeDiseaseCasesChart();
}

// Initialize water quality chart
function initializeWaterQualityChart() {
    const ctx = document.getElementById('waterQualityChart').getContext('2d');
    
    // Use data from first village or selected village
    const villageId = currentSelectedVillage || villagesData[0].id;
    const data = historicalWaterQuality[villageId];
    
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
    const ctx = document.getElementById('diseaseCasesChart').getContext('2d');
    
    const villageId = currentSelectedVillage || villagesData[0].id;
    const data = historicalDiseaseCases[villageId];
    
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

// Initialize map
function initializeMap() {
    // Center map on Northeast India
    map = L.map('map').setView([25.5, 93.5], 7);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add village markers
    villagesData.forEach(village => {
        const color = getRiskColor(village.riskLevel);
        const marker = L.circleMarker([village.coordinates[0], village.coordinates[1]], {
            color: color,
            fillColor: color,
            fillOpacity: 0.7,
            radius: 8 + (village.population / 500)
        }).addTo(map);
        
        const totalCases = Object.values(village.diseases).reduce((sum, d) => sum + d.cases, 0);
        
        marker.bindPopup(`
            <div class="text-center">
                <h6>${village.name}</h6>
                <p class="mb-1">${village.state} • ${village.population.toLocaleString()} people</p>
                <p class="mb-1">Risk Level: <strong style="color: ${color}">${village.riskLevel.toUpperCase()}</strong></p>
                <p class="mb-1">Active Cases: <strong>${totalCases}</strong></p>
                <p class="mb-0">pH: ${village.waterQuality.pH} | E.coli: ${village.waterQuality.eColiLevel}</p>
            </div>
        `);
        
        marker.on('click', () => selectVillage(village.id));
    });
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
    updateCharts();
    
    // Zoom to village on map
    const village = villagesData.find(v => v.id === villageId);
    if (village) {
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

// Start real-time simulation
setTimeout(simulateRealTimeUpdates, 5000); // Start after 5 seconds