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
        municipality: {
            name: "Dibrugarh Municipal Corporation",
            district: "Dibrugarh",
            code: "DMC-2024",
            healthOfficer: "Dr. P.K. Sharma",
            contact: "+91-373-2322234"
        },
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
        municipality: {
            name: "Imphal Municipal Corporation",
            district: "Imphal East",
            code: "IMC-2024",
            healthOfficer: "Dr. Mary Kom",
            contact: "+91-385-2414240"
        },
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
        municipality: {
            name: "Kohima Municipal Council",
            district: "Kohima",
            code: "KMC-2024",
            healthOfficer: "Dr. Naga Singh",
            contact: "+91-370-2240142"
        },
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
        municipality: {
            name: "Shillong Municipal Board",
            district: "East Khasi Hills",
            code: "SMB-2024",
            healthOfficer: "Dr. John Marak",
            contact: "+91-364-2226157"
        },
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
        municipality: {
            name: "Aizawl Municipal Corporation",
            district: "Aizawl",
            code: "AMC-2024",
            healthOfficer: "Dr. Lalthanzuala",
            contact: "+91-389-2347786"
        },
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
        municipality: {
            name: "Itanagar Municipal Corporation",
            district: "Papum Pare",
            code: "ITMC-2024",
            healthOfficer: "Dr. Tenzin Norbu",
            contact: "+91-360-2212777"
        },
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

// Alerts
const alerts = [
    {
        village: 'v1',
        type: 'Water Quality',
        severity: 'high',
        message: 'E. coli levels exceed safety threshold by 80%. Immediate water treatment required.',
        date: '2023-06-10T06:30:00Z'
    },
    {
        village: 'v1',
        type: 'Disease Outbreak',
        severity: 'high',
        message: 'Cholera outbreak detected with 5 new cases in the past 48 hours.',
        date: '2023-06-09T14:20:00Z'
    },
    {
        village: 'v2',
        type: 'Infrastructure',
        severity: 'medium',
        message: 'Main water pipeline damaged due to recent flooding. Temporary repairs in progress.',
        date: '2023-06-08T11:15:00Z'
    },
    {
        village: 'v2',
        type: 'Disease Outbreak',
        severity: 'medium',
        message: 'Typhoid cases increasing, 7 new cases reported in the past week.',
        date: '2023-06-07T09:45:00Z'
    },
    {
        village: 'v3',
        type: 'Water Quality',
        severity: 'low',
        message: 'Turbidity levels slightly elevated due to recent rainfall. Monitoring in progress.',
        date: '2023-06-10T08:00:00Z'
    },
    {
        village: 'v3',
        type: 'Infrastructure',
        severity: 'low',
        message: 'Scheduled maintenance of water filtration system planned for next week.',
        date: '2023-06-09T16:30:00Z'
    }
];

// Health Logs
const healthLogs = {
    'v1': [
        {
            date: '2023-06-10',
            severity: 'high',
            content: 'Cholera outbreak confirmed with 5 new cases. Emergency medical team deployed and water chlorination increased.',
            reporter: 'Dr. Sharma'
        },
        {
            date: '2023-06-08',
            severity: 'high',
            content: 'E. coli levels in main community well measured at 18 CFU, exceeding safety standards. Water advisory issued.',
            reporter: 'Water Quality Team'
        },
        {
            date: '2023-06-05',
            severity: 'medium',
            content: 'Hepatitis A case reported in northern sector. Investigating potential water source contamination.',
            reporter: 'Health Worker Priya'
        },
        {
            date: '2023-06-01',
            severity: 'medium',
            content: 'Distributed water purification tablets to 120 households in flood-affected areas.',
            reporter: 'Relief Coordinator'
        }
    ],
    'v2': [
        {
            date: '2023-06-09',
            severity: 'medium',
            content: 'Typhoid cases increasing with 7 new reports this week. Investigating common water sources.',
            reporter: 'Dr. Ahmed'
        },
        {
            date: '2023-06-07',
            severity: 'medium',
            content: 'Water pipeline damaged by flooding. Temporary water tankers deployed to affected areas.',
            reporter: 'Infrastructure Team'
        },
        {
            date: '2023-06-04',
            severity: 'low',
            content: 'Completed installation of 5 new handpumps with built-in filters in eastern sector.',
            reporter: 'Project Engineer'
        },
        {
            date: '2023-06-02',
            severity: 'low',
            content: 'Conducted water safety workshop at community center, 45 residents attended.',
            reporter: 'Health Educator'
        }
    ],
    'v3': [
        {
            date: '2023-06-10',
            severity: 'low',
            content: 'Routine water quality testing shows parameters within normal range except slightly elevated turbidity.',
            reporter: 'Water Quality Team'
        },
        {
            date: '2023-06-06',
            severity: 'low',
            content: 'Scheduled maintenance of water treatment facility completed. All systems operating normally.',
            reporter: 'Maintenance Supervisor'
        },
        {
            date: '2023-06-03',
            severity: 'medium',
            content: 'Skin infection reported in 3 children. Investigating possible connection to bathing pond water.',
            reporter: 'Nurse Lakshmi'
        },
        {
            date: '2023-05-30',
            severity: 'low',
            content: 'Typhoid vaccination drive completed, reaching 85% of target population.',
            reporter: 'Vaccination Team'
        }
    ]
};

// Historical Water Quality Data (30 days)
const waterQualityHistory = {
    'v1': generateWaterQualityData('high'),
    'v2': generateWaterQualityData('medium'),
    'v3': generateWaterQualityData('low')
};

// Disease Distribution Data
const diseaseDistribution = {
    'v1': {
        typhoid: 8,
        cholera: 12,
        diarrhea: 24,
        hepatitisA: 5,
        dysentery: 7
    },
    'v2': {
        typhoid: 14,
        cholera: 5,
        diarrhea: 18,
        hepatitisA: 2,
        dysentery: 3
    },
    'v3': {
        typhoid: 5,
        cholera: 2,
        diarrhea: 11,
        hepatitisA: 1,
        dysentery: 0
    }
};

// Helper function to generate realistic water quality data
function generateWaterQualityData(riskLevel) {
    const dates = [];
    const pH = [];
    const turbidity = [];
    const eColi = [];
    const chlorine = [];
    
    // Base values depending on risk level
    let baseEColi, baseTurbidity, baseChlorine, basePH;
    let variationEColi, variationTurbidity, variationChlorine, variationPH;
    
    switch(riskLevel) {
        case 'high':
            baseEColi = 15;
            baseTurbidity = 10;
            baseChlorine = 0.2;
            basePH = 6.2;
            variationEColi = 8;
            variationTurbidity = 5;
            variationChlorine = 0.2;
            variationPH = 0.5;
            break;
        case 'medium':
            baseEColi = 6;
            baseTurbidity = 7;
            baseChlorine = 0.5;
            basePH = 7.0;
            variationEColi = 4;
            variationTurbidity = 3;
            variationChlorine = 0.3;
            variationPH = 0.3;
            break;
        case 'low':
            baseEColi = 2;
            baseTurbidity = 3;
            baseChlorine = 0.8;
            basePH = 7.5;
            variationEColi = 2;
            variationTurbidity = 2;
            variationChlorine = 0.2;
            variationPH = 0.2;
            break;
    }
    
    // Generate data for the last 30 days
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        
        // Add some realistic patterns
        let dayFactor = Math.sin(i / 5) * 0.5 + 0.5; // Creates a wave pattern
        
        // Add a "contamination event" for high risk areas
        let contaminationEvent = 0;
        if (riskLevel === 'high' && (i === 8 || i === 9 || i === 10)) {
            contaminationEvent = 10;
        } else if (riskLevel === 'medium' && (i === 15 || i === 16)) {
            contaminationEvent = 5;
        }
        
        // Calculate values with variation and patterns
        let eColiValue = Math.max(0, Math.round(baseEColi + (Math.random() - 0.5) * variationEColi * 2 + dayFactor * 3 + contaminationEvent));
        let turbidityValue = Math.max(0, (baseTurbidity + (Math.random() - 0.5) * variationTurbidity * 2 + dayFactor * 2 + contaminationEvent / 3).toFixed(1));
        let chlorineValue = Math.max(0, (baseChlorine + (Math.random() - 0.5) * variationChlorine + dayFactor * 0.1).toFixed(2));
        let pHValue = Math.max(5.5, Math.min(8.5, (basePH + (Math.random() - 0.5) * variationPH).toFixed(1)));
        
        eColi.push(eColiValue);
        turbidity.push(turbidityValue);
        chlorine.push(chlorineValue);
        pH.push(pHValue);
    }
    
    return {
        dates,
        pH,
        turbidity,
        eColi,
        chlorine
    };
}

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
    switch (riskLevel.toLowerCase()) {
        case 'low':
            return '#24b96f';           // bright green
        case 'medium':
            return '#ffcd38';           // strong yellow
        case 'high':
            return '#ff4d4d';           // bright red
        default:
            return '#6c757d';           // neutral gray
    }
}

// Helper function to get alert type color
function getAlertColor(type) {
    switch (type.toLowerCase()) {
        case 'critical':
            return '#ff4d4d';           // bright red
        case 'warning':
            return '#ffae42';           // orange
        case 'info':
            return '#3182ce';           // strong blue
        default:
            return '#6c757d';           // gray
    }
}