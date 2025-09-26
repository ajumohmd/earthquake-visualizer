import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, LayersControl, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Helper to update map center
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center);
  }, [center, map]);
  return null;
}

function MapView({ earthquakes }) {
  if (!earthquakes || earthquakes.length === 0)
    return <p className="text-center mt-4">No earthquake data to display</p>;

  const center = [earthquakes[0].coordinates[1], earthquakes[0].coordinates[0]];

  return (
    <div className="h-96 sm:h-[500px] w-full rounded-lg shadow-lg my-4">
      
       <MapContainer
      center={[20, 0]}
      zoom={2}
      style={{ height: "100%", width: "100%", zIndex: 0 }} // zIndex 0 ensures map stays under other content
    >

        <MapUpdater center={center} />

        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Globe View">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Satellite View">
            <TileLayer
              attribution='Tiles &copy; Esri'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        {earthquakes.map((eq) => {
        const [lon, lat] = eq.coordinates;
        const magnitude = eq.mag;
        let color = "green";
        if (magnitude >= 5) color = "red";
        else if (magnitude >= 3) color = "orange";
          return (
            <Marker key={eq.id} position={[lat, lon]}>
              <Popup>
                <strong>{eq.place}</strong> <br />
                Magnitude: {eq.mag} <br />
                Time: {new Date(eq.time).toLocaleString()}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default MapView;
