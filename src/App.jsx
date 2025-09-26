import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filters from "./components/Filters";
import MapView from "./components/MapView";
import Charts from "./components/Charts";
import EarthquakeList from "./components/EarthquakeList";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [filteredEarthquakes, setFilteredEarthquakes] = useState([]);

  // Add these lines for responsive sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetch(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
    )
      .then((res) => res.json())
      .then((data) => {
        const eqs = data.features.map((f) => ({
          id: f.id,
          place: f.properties.place,
          mag: f.properties.mag,
          time: f.properties.time,
          coordinates: f.geometry.coordinates,
        }));
        setEarthquakes(eqs);
        setFilteredEarthquakes(eqs);
      })
      .catch((err) => console.error("Error fetching earthquakes:", err));
  }, []);

   return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
  <Header />

  <div className="flex flex-1 flex-col md:flex-row max-w-7xl mx-auto w-full p-4 relative">
    {/* Desktop sidebar */}
    <aside className="hidden md:block w-56 bg-white shadow-md rounded-lg p-4 sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto">
      <Sidebar earthquakes={filteredEarthquakes} />
    </aside>

    {/* Main content */}
    <main className="flex-1 flex flex-col space-y-4 md:ml-4">
      {/* Mobile sidebar toggle */}
      <div className="md:hidden flex justify-between items-center mb-2">
        <button
          className="bg-sky-600 text-white px-4 py-2 rounded"
          onClick={() => setSidebarOpen(true)}
        >
          Open Sidebar
        </button>
      </div>

     {/* Mobile Sidebar */}
<div
  className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 md:hidden ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  {/* Close button always on top */}
  <button
    className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded z-50"
    onClick={() => setSidebarOpen(false)}
  >
    ✕
  </button>

  {/* Scrollable content */}
  <div className="h-full pt-12 overflow-y-auto p-4">
    <Sidebar earthquakes={filteredEarthquakes} />
  </div>
</div>

{/* Overlay */}
{sidebarOpen && (
  <div
    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
    onClick={() => setSidebarOpen(false)}
  ></div>
)}


      
      {/* Filters */}
<div id="filters" className="w-full mb-8">
  <Filters
    earthquakes={earthquakes}
    setFilteredEarthquakes={setFilteredEarthquakes}
  />
</div>

<div className="w-full mb-8"> {/* outer container with margin-bottom */}
  <div
    id="map"
    className="w-full h-64 sm:h-80 md:h-96 mb-8 relative overflow-hidden" // important
  >
    <MapView earthquakes={filteredEarthquakes} />
  </div>
</div>


{/* Charts */}
<div id="charts" className="w-full mb-8">
  <Charts earthquakes={filteredEarthquakes} />
</div>

{/* Earthquake List */}
<div id="list" className="w-full mb-8">
  <EarthquakeList earthquakes={filteredEarthquakes} />
</div>

    </main>
  </div>
<footer id="footer" className="w-full mt-8">
    <Footer />
  </footer>
</div>


   )}
export default App;
