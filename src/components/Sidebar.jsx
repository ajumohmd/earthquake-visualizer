// Sidebar.jsx
import React from "react";

function Sidebar({ earthquakes }) {
  if (!earthquakes || earthquakes.length === 0) {
    return (
      <div className="w-64 p-4 bg-gray-100 shadow-md sticky top-0 h-screen space-y-6">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  // Filter only earthquakes with valid magnitude
  const validQuakes = earthquakes.filter(eq => typeof eq.mag === "number");

  const total = validQuakes.length;

  const avgMag =
    total > 0
      ? validQuakes.reduce((sum, eq) => sum + eq.mag, 0) / total
      : 0;

  const strongest =
    validQuakes.length > 0
      ? validQuakes.reduce((max, eq) => (eq.mag > max.mag ? eq : max), validQuakes[0])
      : { mag: 0, place: "N/A" };

  const latest =
    earthquakes.length > 0
      ? earthquakes.reduce((latestEq, eq) => (eq.time > latestEq.time ? eq : latestEq), earthquakes[0])
      : { time: 0 };

  return (
    <div className="w-64 p-4 bg-gray-100 shadow-md sticky top-0 h-screen space-y-6">
      <h2 className="text-xl font-semibold mb-4">🌐 Dashboard</h2>

      {/* Stats Cards */}
      <div className="space-y-3">
        <div className="p-3 bg-white rounded-lg shadow text-center">
          <p className="text-gray-500">Total Quakes</p>
          <p className="text-2xl font-bold">{total}</p>
        </div>

        <div className="p-3 bg-white rounded-lg shadow text-center">
          <p className="text-gray-500">Avg. Magnitude</p>
          <p className="text-2xl font-bold">{avgMag.toFixed(2)}</p>
        </div>

        <div className="p-3 bg-white rounded-lg shadow text-center">
          <p className="text-gray-500">Strongest</p>
          <p className="font-semibold">
            {strongest.mag} — {strongest.place}
          </p>
        </div>

        <div className="p-3 bg-white rounded-lg shadow text-center">
          <p className="text-gray-500">Latest</p>
          <p className="font-semibold">
            {new Date(latest.time).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">Marker Legend</h3>
        <ul className="space-y-1">
          <li>
            <span className="inline-block w-3 h-3 bg-red-500 mr-2 rounded-full"></span>
            Magnitude 5+
          </li>
          <li>
            <span className="inline-block w-3 h-3 bg-orange-400 mr-2 rounded-full"></span>
            Magnitude 3–5
          </li>
          <li>
            <span className="inline-block w-3 h-3 bg-green-400 mr-2 rounded-full"></span>
            Magnitude &lt;3
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
