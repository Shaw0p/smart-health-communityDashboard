# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

The Smart Community Health Monitoring System is a web-based dashboard for monitoring water-borne disease outbreaks and water quality in Northeast India villages. It provides real-time health monitoring, AI-powered recommendations, and early warning capabilities.

**Technology Stack**: Pure frontend application using vanilla JavaScript, Bootstrap 5, Chart.js, and Leaflet.js for mapping.

## Common Development Commands

### Local Development Server
```bash
# Using Python 3 (recommended)
python -m http.server 8000

# Using Node.js live-server
npx live-server

# Using PHP
php -S localhost:8000
```

### File Structure
```
├── index.html          # Main HTML structure and layout
├── app.js             # Primary application logic and event handling  
├── data.js            # Sample data generation and data structures
├── styles.css         # Custom CSS styling and responsive design
└── README.md          # Project documentation
```

## Architecture Overview

### Core Components

**Main Application (`app.js`)**
- Dashboard initialization and state management via `initializeDashboard()`
- Chart management using Chart.js for water quality trends and disease cases
- Interactive map with Leaflet.js showing village locations and risk levels
- Real-time data simulation updating every 30 seconds
- Event-driven architecture with village selection filtering

**Data Layer (`data.js`)**
- Static village data for 6 Northeast Indian villages with health metrics
- Historical data generation functions for charts (`generateHistoricalData()`, `generateDiseaseHistoryData()`)
- AI recommendations system with priority-based categorization
- Helper functions for color coding and risk level visualization

**UI Components (`index.html` + `styles.css`)**
- Bootstrap 5-based responsive layout with sidebar and main content area
- Village cards displaying water quality parameters and disease statistics
- Alert system with real-time notifications
- AI recommendations panel with priority-based styling
- Health log table with sortable disease case data

### Data Flow Architecture

1. **Application Initialization**: `DOMContentLoaded` → `initializeDashboard()` → populate all UI components
2. **Village Selection**: User interaction → `selectVillage()` → update all components with filtered data
3. **Real-time Updates**: `simulateRealTimeUpdates()` → modify village water quality data → refresh UI components
4. **Chart Management**: Village filtering → `updateCharts()` → destroy/recreate Chart.js instances with new data

### Key Design Patterns

**Component Rendering Pattern**: Each UI section has its own render function (`renderVillageCards()`, `renderAlerts()`, `renderRecommendations()`, `renderHealthLog()`) that can be called independently when data changes.

**Data Filtering**: Global `currentSelectedVillage` state drives `getFilteredVillages()` function, which is used consistently across all rendering functions.

**Chart Lifecycle**: Charts are destroyed and recreated rather than updated to handle dynamic data changes and prevent memory leaks.

### Data Structures

**Village Data Schema**:
- `id`, `name`, `state`, `population`, `coordinates`
- `riskLevel`: "low" | "medium" | "high"
- `waterQuality`: pH, turbidity, eColiLevel, chlorineResidual, lastUpdated
- `diseases`: cholera, diarrhea, typhoid, hepatitisA (each with cases and trend)
- `alerts`: array with type, message, timestamp

**Historical Data**: Generated programmatically for the last 30 days with realistic variations around current values.

## Important Implementation Notes

### Real-time Simulation
The app includes a real-time simulation system that updates water quality parameters every 30 seconds using `simulateRealTimeUpdates()`. This creates realistic data variations for demonstration purposes.

### Chart.js Integration
Charts are recreated (not updated) when village selection changes to ensure proper data binding. The `updateCharts()` function destroys existing chart instances before creating new ones.

### Map Integration  
Uses Leaflet.js with OpenStreetMap tiles. Village markers are sized based on population and colored by risk level. Clicking markers triggers village selection.

### Responsive Design
Mobile-first approach with custom CSS media queries. Layout collapses to single column on mobile with adjusted card sizes and hidden navbar elements.

### Bootstrap Dependencies
The application relies heavily on Bootstrap 5 classes for layout, components, and utilities. Custom CSS extends Bootstrap with additional styling for risk levels, alerts, and recommendations.

## File Dependencies

### External CDN Dependencies
- Bootstrap 5.3.0 (CSS + JS)
- Chart.js (latest from CDN)
- Leaflet 1.9.4 (CSS + JS)
- Font Awesome 6.0.0 (icons)

### Internal File Dependencies
- `index.html` → loads all CSS/JS files and external dependencies
- `app.js` → depends on `data.js` being loaded first (uses `villagesData`, `historicalWaterQuality`, `historicalDiseaseCases`, `aiRecommendations`)
- `styles.css` → standalone, enhances Bootstrap styling

Load order: External CSS → `styles.css` → External JS → `data.js` → `app.js`