# Earthquake Visualizer

A **React-based Earthquake Visualizer** that displays recent earthquake activity around the world using the USGS Earthquake API.  
The application provides an interactive map, charts, and a responsive sidebar with earthquake statistics.

---

## Features
- **Interactive Map:** Displays earthquake locations with circle markers sized and colored by magnitude using **react-leaflet**.
- **Sidebar:** Shows total earthquakes, average magnitude, strongest and latest earthquake, and marker legend.
- **Charts:** Visual representation of earthquake magnitudes and frequency.
- **Earthquake List:** Detailed list of earthquakes with location, magnitude, and time.
- **Filters:** Filter earthquakes by magnitude.
- **Responsive Design:** Works on both desktop and mobile views with a collapsible sidebar.
- **Live Data:** Fetches real-time data from the USGS Earthquake API (no authentication required).

---

## Project Structure

earthquake-visualizer/
├── src/
│ ├── components/
│ │ ├── Charts.jsx # Component for earthquake charts
│ │ ├── EarthquakeList.jsx # Component for listing earthquakes
│ │ ├── Filters.jsx # Filter controls for earthquakes
│ │ ├── Header.jsx # Navigation and header
│ │ ├── Footer.jsx # Footer content
│ │ ├── MapView.jsx # Leaflet map component
│ │ └── Sidebar.jsx # Sidebar showing stats and legend
│ ├── index.css # Tailwind CSS styles
│ ├── index.js # React entry point
│ ├── reportWebVitals.js
│ ├── setupTests.js
│ └── logo.svg
├── tailwind.config.js # Tailwind CSS configuration
├── package.json
└── README.md # This file


---

## Dependencies

- `react` & `react-dom` – core React libraries  
- `react-leaflet` & `leaflet` – interactive map  
- `tailwindcss` – styling and responsive layout  

---

## API Used

[USGS Earthquake API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson)  

- Fetches all earthquakes from the past day  
- Provides location, magnitude, and time for each earthquake  

---

## Live Demo

Add your **CodeSandbox or Vercel link here** once deployed:  


npm install

npm start


Fully responsive for desktop and mobile

Sidebar can be toggled on mobile

Circle markers are colored by earthquake magnitude:

Red: 5+

Orange: 3–5

Green: <3