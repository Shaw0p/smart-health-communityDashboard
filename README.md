# Smart Community Health Monitoring System

A comprehensive web-based dashboard for monitoring water-borne disease outbreaks and water quality in rural Northeast India villages. This interactive system provides early warning capabilities, AI-powered recommendations, and real-time health monitoring to support timely interventions.

## 🌟 Features

### Dashboard Overview
- **Village Health Cards**: Real-time overview of 6 Northeast Indian villages with risk level indicators
- **Color-coded Risk Assessment**: Visual indicators for low (green), medium (yellow), and high (red) risk areas
- **Population and Health Statistics**: Current disease case counts and trends for each village

### Water Quality Monitoring
- **Multi-parameter Tracking**: pH levels, turbidity, E. coli levels, and chlorine residual
- **Historical Trend Analysis**: Interactive charts showing 14-day water quality trends
- **Threshold Alerts**: Automatic warnings when parameters exceed safe limits
- **Real-time Simulation**: Live data updates every 30 seconds

### Disease Surveillance
- **Multi-disease Tracking**: Cholera, diarrhea, typhoid, and Hepatitis A cases
- **Trend Analysis**: Visual indicators for increasing, decreasing, or stable disease patterns
- **Community Health Log**: Detailed table view of all reported cases with filtering
- **Historical Charts**: Disease case progression over time

### Alert System
- **Real-time Notifications**: Critical, warning, and info-level alerts
- **Priority-based Display**: Most urgent alerts shown first
- **Village-specific Alerts**: Location-based alert filtering
- **Timestamp Tracking**: When alerts were first detected

### AI Recommendations
- **Intelligent Analysis**: Context-aware recommendations based on current conditions
- **Priority Classification**: Critical, high, medium, and low priority recommendations
- **Action-oriented Guidance**: Specific steps for local authorities
- **Category-based Organization**: Water treatment, medical, infrastructure, and emergency responses

### Interactive Mapping
- **Geographic Visualization**: Interactive map of Northeast India with village locations
- **Risk-based Markers**: Color-coded markers reflecting each village's risk level
- **Population-scaled Indicators**: Marker size represents village population
- **Detailed Popups**: Click for comprehensive village information
- **Zoom Functionality**: Focus on specific villages or view regional overview

### Location Filtering
- **Village-specific Views**: Filter all displays to focus on individual villages
- **Regional Overview**: View all villages simultaneously
- **Dynamic Updates**: All components update automatically when filters change
- **Cross-component Integration**: Map, charts, and tables stay synchronized

## 🗺️ Covered Regions

The system monitors 6 villages across Northeast Indian states:
- **Dibrugarh Village** (Assam) - High Risk - 1,250 population
- **Imphal East** (Manipur) - Medium Risk - 980 population
- **Kohima Hills** (Nagaland) - Low Risk - 1,580 population
- **Shillong Valley** (Meghalaya) - Medium Risk - 2,100 population
- **Aizawl District** (Mizoram) - High Risk - 1,750 population
- **Itanagar Central** (Arunachal Pradesh) - Low Risk - 1,320 population

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge, Opera)
- Local web server (optional, but recommended for full functionality)

### Installation

1. **Clone or Download**
   ```bash
   git clone <repository-url>
   cd smart-community-health-monitor
   ```

2. **Simple Setup**
   - Open `index.html` directly in your web browser, or

3. **Local Server Setup** (Recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have live-server installed)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```

4. **Access the Application**
   - Direct file: `file:///path/to/index.html` (right now not added)
   - Local server: `http://localhost:8000` (right now not working just a demo)

## 📁 Project Structure

```
smart-community-health-monitor/
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS styling
├── app.js             # Main application logic
├── data.js            # Sample data and data generation
└── README.md          # This documentation
```

## 🔧 Technical Stack

- **Frontend Framework**: Bootstrap 5.3.0
- **Charts**: Chart.js
- **Mapping**: Leaflet.js with OpenStreetMap
- **Icons**: Font Awesome 6.0.0
- **Vanilla JavaScript**: ES6+ features
- **Responsive Design**: Mobile-first approach

## 📊 Data Structure

### Village Data
Each village contains:
- Basic information (name, state, population, coordinates)
- Risk level assessment (low/medium/high)
- Water quality parameters (pH, turbidity, E. coli, chlorine)
- Disease case counts and trends
- Active alerts and notifications

### Sample Water Quality Thresholds
- **pH**: Safe range 6.5-8.5
- **Turbidity**: < 10 NTU recommended
- **E. coli**: < 100 CFU/100ml safe
- **Chlorine Residual**: 0.5-2.0 mg/L optimal

### Disease Monitoring
- **Cholera**: Highest priority pathogen
- **Diarrhea**: Most common water-borne illness
- **Typhoid**: Moderate priority tracking
- **Hepatitis A**: Long-term health impact monitoring

## 🎯 Key Use Cases

1. **Public Health Officials**: Monitor disease outbreaks and coordinate responses
2. **Water Quality Managers**: Track treatment system performance
3. **Emergency Responders**: Identify high-risk areas requiring intervention
4. **Local Authorities**: Access AI recommendations for preventive measures
5. **Healthcare Workers**: Understand disease patterns and resource needs
6. **Researchers**: Analyze correlation between water quality and health outcomes

## 🔄 Real-time Features

- **Automatic Updates**: Water quality parameters update every 30 seconds
- **Live Alerts**: New alerts appear immediately when thresholds are exceeded
- **Dynamic Charts**: Historical data updates with new measurements
- **Interactive Filtering**: Instant response to location selection changes
- **Map Synchronization**: All components stay synchronized with current selections

## 📱 Mobile Responsiveness

- **Adaptive Layout**: Optimized for tablets and smartphones
- **Touch-friendly Interface**: Large buttons and touch targets
- **Readable Text**: Appropriate font sizes for mobile screens
- **Collapsible Sections**: Efficient use of limited screen space
- **Map Optimization**: Mobile-optimized map controls and popups

## 🎨 UI/UX Design Principles

- **Color-coded Risk Levels**: Intuitive visual communication
- **Clear Typography**: Easy-to-read fonts and appropriate sizes
- **Consistent Iconography**: Font Awesome icons throughout
- **Hover Effects**: Interactive feedback for user actions
- **Loading States**: Visual feedback during data updates
- **Accessibility**: High contrast colors and semantic HTML

## 🔮 Future Enhancements

- **Real Sensor Integration**: Connect to actual IoT water quality sensors
- **SMS/Email Alerts**: Automated notifications to health officials
- **Predictive Analytics**: Machine learning for outbreak prediction
- **Multi-language Support**: Local language interfaces
- **Offline Functionality**: PWA capabilities for rural connectivity
- **Advanced Reporting**: PDF generation for health reports
- **User Authentication**: Role-based access control
- **Data Export**: CSV/Excel export functionality
- **API Integration**: Connect with national health databases

## 📞 Support

This is a demonstration project showcasing early warning system capabilities. For questions about implementation or customization, please refer to the code comments and documentation.

## 📄 License

This project is created for educational and demonstration purposes. Please adapt and modify according to your specific needs and local regulations.

---

**Note**: This system uses simulated data for demonstration purposes. In a production environment, it would be connected to real water quality sensors and health reporting systems.