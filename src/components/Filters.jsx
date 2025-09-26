import React, { useState } from "react";

function Filters({ earthquakes, setFilteredEarthquakes }) {
  const [minMagnitude, setMinMagnitude] = useState(0);

 const handleApply = () => {
  if (!earthquakes) return;
  const filtered = earthquakes.filter(eq => eq.mag >= minMagnitude);
  setFilteredEarthquakes(filtered);
};


const handleReset = () => {
  setMinMagnitude(0);
  if (earthquakes) setFilteredEarthquakes([...earthquakes]); // spread to create new reference
};


  return (
    <div className="bg-white p-5 rounded-lg shadow-lg space-y-4 w-full">
      <h2 className="text-xl font-semibold text-gray-800">🔍 Filters</h2>

      <label className="block">
        Minimum Magnitude:
        <input
          type="number"
          step="0.1"
          min="0"
          value={minMagnitude}
          onChange={(e) => setMinMagnitude(parseFloat(e.target.value))}
          className="mt-2 p-2 border rounded w-full focus:ring-indigo-500 focus:border-indigo-500"
        />
      </label>

      <div className="flex justify-between space-x-2">
        <button
          onClick={handleApply}
          className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Apply
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Filters;
