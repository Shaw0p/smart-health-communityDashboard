// Sample data for Smart Community Health Monitoring System
// Northeast India villages with realistic water quality and health data

const villagesData = [
    {
        id: 1,
        name: "Dibrugarh Village",
        state: "Assam",
        population: 1250,
        coordinates: [27.4728, 94.9120],
        riskLevel: "high",
        waterQuality: {
            pH: 6.2,
            turbidity: 15.8,
            eColiLevel: 180,
            chlorineResidual: 0.3,
            lastUpdated: "2024-01-15T10:30:00Z"
        },
        diseases: {
            cholera: { cases: 8, trend: "increasing" },
            diarrhea: { cases: 23, trend: "stable" },
            typhoid: { cases: 4, trend: "decreasing" },
            hepatitisA: { cases: 2, trend: "stable" }
        },
        alerts: [
            {
                type: "critical",
                message: "E. coli levels exceed safe limits",
                timestamp: "2024-01-15T08:00:00Z"
            },
            {
                type: "warning",
                message: "pH levels below optimal range",
                timestamp: "2024-01-14T16:00:00Z"
            }
        ]
    },
    {
        id: 2,
        name: "Imphal East",
        state: "Manipur",
        population: 980,
        coordinates: [24.8170, 93.9368],
        riskLevel: "medium",
        waterQuality: {
            pH: 7.1,
            turbidity: 8.2,
            eColiLevel: 45,
            chlorineResidual: 0.8,
            lastUpdated: "2024-01-15T11:15:00Z"
        },
        diseases: {
            cholera: { cases: 2, trend: "stable" },
            diarrhea: { cases: 12, trend: "decreasing" },
            typhoid: { cases: 1, trend: "stable" },
            hepatitisA: { cases: 0, trend: "stable" }
        },
        alerts: [
            {
                type: "info",
                message: "Recent water treatment maintenance completed",
                timestamp: "2024-01-13T09:00:00Z"
            }
        ]
    },
    {
        id: 3,
        name: "Kohima Hills",
        state: "Nagaland",
        population: 1580,
        coordinates: [25.6751, 94.1086],
        riskLevel: "low",
        waterQuality: {
            pH: 7.4,
            turbidity: 3.2,
            eColiLevel: 8,
            chlorineResidual: 1.2,
            lastUpdated: "2024-01-15T12:00:00Z"
        },
        diseases: {
            cholera: { cases: 0, trend: "stable" },
            diarrhea: { cases: 5, trend: "stable" },
            typhoid: { cases: 0, trend: "stable" },
            hepatitisA: { cases: 1, trend: "stable" }
        },
        alerts: []
    },
    {
        id: 4,
        name: "Shillong Valley",
        state: "Meghalaya",
        population: 2100,
        coordinates: [25.5788, 91.8933],
        riskLevel: "medium",
        waterQuality: {
            pH: 6.8,
            turbidity: 12.5,
            eColiLevel: 85,
            chlorineResidual: 0.6,
            lastUpdated: "2024-01-15T10:45:00Z"
        },
        diseases: {
            cholera: { cases: 3, trend: "stable" },
            diarrhea: { cases: 18, trend: "increasing" },
            typhoid: { cases: 2, trend: "stable" },
            hepatitisA: { cases: 1, trend: "stable" }
        },
        alerts: [
            {
                type: "warning",
                message: "Turbidity levels elevated after recent rainfall",
                timestamp: "2024-01-14T14:30:00Z"
            }
        ]
    },
    {
        id: 5,
        name: "Aizawl District",
        state: "Mizoram",
        population: 1750,
        coordinates: [23.7271, 92.7176],
        riskLevel: "high",
        waterQuality: {
            pH: 5.9,
            turbidity: 22.3,
            eColiLevel: 220,
            chlorineResidual: 0.2,
            lastUpdated: "2024-01-15T09:20:00Z"
        },
        diseases: {
            cholera: { cases: 12, trend: "increasing" },
            diarrhea: { cases: 35, trend: "increasing" },
            typhoid: { cases: 6, trend: "stable" },
            hepatitisA: { cases: 3, trend: "increasing" }
        },
        alerts: [
            {
                type: "critical",
                message: "Multiple water quality parameters exceed safe limits",
                timestamp: "2024-01-15T07:30:00Z"
            },
            {
                type: "critical",
                message: "Potential cholera outbreak detected",
                timestamp: "2024-01-14T18:00:00Z"
            }
        ]
    },
    {
        id: 6,
        name: "Itanagar Central",
        state: "Arunachal Pradesh",
        population: 1320,
        coordinates: [27.0844, 93.6053],
        riskLevel: "low",
        waterQuality: {
            pH: 7.2,
            turbidity: 4.1,
            eColiLevel: 12,
            chlorineResidual: 1.0,
            lastUpdated: "2024-01-15T11:30:00Z"
        },
        diseases: {
            cholera: { cases: 0, trend: "stable" },
            diarrhea: { cases: 7, trend: "stable" },
            typhoid: { cases: 1, trend: "stable" },
            hepatitisA: { cases: 0, trend: "stable" }
        },
        alerts: []
    }
];

// Historical water quality data for charts (30 days)
const historicalWaterQuality = generateHistoricalData();
const historicalDiseaseCases = generateDiseaseHistoryData();

function generateHistoricalData() {
    const data = {};
    const now = new Date();
    
    villagesData.forEach(village => {
        data[village.id] = {
            dates: [],
            pH: [],
            turbidity: [],
            eColiLevel: []
        };
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            data[village.id].dates.push(date.toISOString().split('T')[0]);
            
            // Generate realistic variations around current values
            const baseValues = village.waterQuality;
            data[village.id].pH.push(baseValues.pH + (Math.random() - 0.5) * 1.0);
            data[village.id].turbidity.push(Math.max(0, baseValues.turbidity + (Math.random() - 0.5) * 10));
            data[village.id].eColiLevel.push(Math.max(0, baseValues.eColiLevel + (Math.random() - 0.5) * 50));
        }
    });
    
    return data;
}

function generateDiseaseHistoryData() {
    const data = {};
    const now = new Date();
    const diseases = ['cholera', 'diarrhea', 'typhoid', 'hepatitisA'];
    
    villagesData.forEach(village => {
        data[village.id] = {
            dates: [],
            diseases: {}
        };
        
        diseases.forEach(disease => {
            data[village.id].diseases[disease] = [];
        });
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            data[village.id].dates.push(date.toISOString().split('T')[0]);
            
            diseases.forEach(disease => {
                const baseCases = village.diseases[disease].cases;
                const variation = Math.max(0, Math.floor(baseCases + (Math.random() - 0.5) * 10));
                data[village.id].diseases[disease].push(variation);
            });
        }
    });
    
    return data;
}

// AI Recommendations based on village conditions
const aiRecommendations = {
    1: [ // Dibrugarh Village
        {
            priority: "high",
            category: "water_treatment",
            recommendation: "Immediate chlorine treatment required to reduce E. coli levels",
            action: "Deploy mobile water purification unit"
        },
        {
            priority: "high",
            category: "medical",
            recommendation: "Increase cholera surveillance and distribute ORS packets",
            action: "Medical team deployment needed"
        },
        {
            priority: "medium",
            category: "infrastructure",
            recommendation: "pH adjustment system installation needed",
            action: "Contact water engineering team"
        }
    ],
    2: [ // Imphal East
        {
            priority: "low",
            category: "monitoring",
            recommendation: "Continue routine water quality monitoring",
            action: "Maintain current testing schedule"
        }
    ],
    3: [ // Kohima Hills
        {
            priority: "low",
            category: "maintenance",
            recommendation: "Regular system maintenance to maintain good water quality",
            action: "Schedule monthly inspections"
        }
    ],
    4: [ // Shillong Valley
        {
            priority: "medium",
            category: "water_treatment",
            recommendation: "Install improved filtration system to reduce turbidity",
            action: "Request filtration equipment"
        },
        {
            priority: "low",
            category: "monitoring",
            recommendation: "Monitor diarrhea cases closely",
            action: "Weekly health surveys"
        }
    ],
    5: [ // Aizawl District
        {
            priority: "critical",
            category: "emergency",
            recommendation: "Emergency intervention required - multiple critical parameters",
            action: "Deploy emergency response team immediately"
        },
        {
            priority: "critical",
            category: "medical",
            recommendation: "Isolate suspected cholera cases and implement outbreak control",
            action: "Medical emergency response needed"
        },
        {
            priority: "high",
            category: "water_supply",
            recommendation: "Provide alternative safe water supply immediately",
            action: "Deploy water tankers"
        }
    ],
    6: [ // Itanagar Central
        {
            priority: "low",
            category: "maintenance",
            recommendation: "Maintain excellent water quality standards",
            action: "Continue current practices"
        }
    ]
};

// Helper function to get risk level color
function getRiskColor(riskLevel) {
    switch (riskLevel) {
        case 'low': return '#28a745';
        case 'medium': return '#ffc107';
        case 'high': return '#dc3545';
        default: return '#6c757d';
    }
}

// Helper function to get alert type color
function getAlertColor(type) {
    switch (type) {
        case 'critical': return '#dc3545';
        case 'warning': return '#ffc107';
        case 'info': return '#17a2b8';
        default: return '#6c757d';
    }
}