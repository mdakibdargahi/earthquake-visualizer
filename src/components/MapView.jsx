// src/components/MapView.jsx
import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import EarthquakeMarker from "./EarthquakeMarker";

// Fix for default Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const MapView = ({ earthquakes, selectedQuake, onQuakeSelect }) => {
  const mapRef = useRef(null);
  const [mapCenter] = useState([20, 0]);
  const [zoom] = useState(2);

  // Center map on selected earthquake
  useEffect(() => {
    if (selectedQuake && mapRef.current) {
      const map = mapRef.current;
      map.flyTo(selectedQuake.coordinates, 6, {
        duration: 1.5,
      });
    }
  }, [selectedQuake]);

  // Filter out earthquakes with invalid coordinates
  const validEarthquakes = earthquakes.filter(
    (quake) =>
      quake.coordinates &&
      quake.coordinates[0] &&
      quake.coordinates[1] &&
      !isNaN(quake.coordinates[0]) &&
      !isNaN(quake.coordinates[1])
  );

  // Calculate bounds to fit all earthquakes
  useEffect(() => {
    if (validEarthquakes.length > 0 && mapRef.current) {
      const bounds = L.latLngBounds(
        validEarthquakes.map((quake) => quake.coordinates)
      );
      if (bounds.isValid()) {
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [validEarthquakes]);

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        zoomControl={false}
        className="w-full h-full"
        ref={mapRef}
        minZoom={2}
        maxZoom={10}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />

        {/* Render earthquake markers */}
        {validEarthquakes.map((earthquake) => (
          <EarthquakeMarker
            key={earthquake.id}
            earthquake={earthquake}
            onMarkerClick={onQuakeSelect}
          />
        ))}
      </MapContainer>

      {/* Map Controls Overlay */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
        <div className="text-sm">
          <p className="font-semibold text-gray-800">
            {validEarthquakes.length} earthquakes
          </p>
          <p className="text-gray-500 text-xs">
            Zoom and click markers for details
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapView;
