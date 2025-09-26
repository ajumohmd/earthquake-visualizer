import axios from "axios";

const BASE_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";

export const fetchEarthquakes = async () => {
  try {
    const res = await axios.get(BASE_URL);
    return res.data.features.map(eq => ({
      id: eq.id,
      place: eq.properties.place,
      magnitude: eq.properties.mag,
      time: new Date(eq.properties.time),
      coordinates: [eq.geometry.coordinates[1], eq.geometry.coordinates[0]],
    }));
  } catch (error) {
    console.error("Error fetching earthquakes:", error);
    return [];
  }
};
