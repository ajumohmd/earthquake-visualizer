import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Charts({ earthquakes }) {
  if (!earthquakes || earthquakes.length === 0)
    return <p className="text-center mt-4">No chart data available</p>;

  // Filter out earthquakes with null magnitude
  const validEarthquakes = earthquakes.filter((eq) => eq.mag !== null);

  if (validEarthquakes.length === 0)
    return <p className="text-center mt-4">No valid magnitude data</p>;

  const counts = {};
  validEarthquakes.forEach((eq) => {
    const mag = eq.mag.toFixed(1);
    counts[mag] = (counts[mag] || 0) + 1;
  });

  const data = {
    labels: Object.keys(counts),
    datasets: [
      {
        label: "Number of Earthquakes",
        data: Object.values(counts),
        backgroundColor: "rgba(14, 165, 233, 0.7)",
        borderColor: "rgba(14, 165, 233, 1)",
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Earthquake Magnitude Distribution" },
    },
    scales: {
      y: { beginAtZero: true },
      x: { title: { display: true, text: "Magnitude" } },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg w-full h-80 sm:h-96 my-4">
      <Bar data={data} options={options} />
    </div>
  );
}

export default Charts;
