import React from "react";

function EarthquakeList({ earthquakes }) {
  if (!earthquakes || earthquakes.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-6">
        No earthquakes match your filters.
      </div>
    );
  }

  // Function to determine card border color based on magnitude
  const getBorderColor = (mag) => {
    if (mag >= 5) return "border-red-600";
    if (mag >= 4) return "border-orange-500";
    if (mag >= 3) return "border-yellow-500";
    return "border-green-400";
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">📋 Recent Earthquakes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {earthquakes.map((eq) => (
          <div
            key={eq.id}
            className={`border-l-4 ${getBorderColor(eq.mag)} bg-white shadow-md rounded p-4 flex flex-col`}
          >
            <span className="text-gray-700 font-medium">{eq.place}</span>
            <span className="mt-2 text-gray-500">Magnitude: {eq.mag}</span>
            <span className="mt-1 text-gray-400 text-sm">
              {new Date(eq.time).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EarthquakeList;
