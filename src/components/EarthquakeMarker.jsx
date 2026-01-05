// src/components/EarthquakeMarker.jsx
import React from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import {
  FaMapMarkerAlt,
  FaRulerVertical,
  FaClock,
  FaMapPin,
} from "react-icons/fa";
import {
  getMarkerColor,
  getMarkerSize,
  formatDepth,
  formatMagnitude,
} from "../utils/mapHelpers";

const EarthquakeMarker = ({ earthquake, onMarkerClick }) => {
  const { coordinates, magnitude, place, depth, timeAgo, title } = earthquake;

  const markerColor = getMarkerColor(magnitude);
  const markerSize = getMarkerSize(magnitude);

  const customIcon = L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: ${markerSize * 2}px;
        height: ${markerSize * 2}px;
        background-color: ${markerColor};
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: ${Math.max(10, markerSize - 2)}px;
      ">
        ${formatMagnitude(magnitude)}
      </div>
    `,
    iconSize: [markerSize * 2, markerSize * 2],
    iconAnchor: [markerSize, markerSize],
  });

  const handleClick = () => {
    if (onMarkerClick) {
      onMarkerClick(earthquake);
    }
  };

  return (
    <Marker
      position={coordinates}
      icon={customIcon}
      eventHandlers={{
        click: handleClick,
      }}
    >
      <Popup>
        <div className="p-2 min-w-[250px]">
          <div className="flex items-start gap-3 mb-3">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: markerColor }}
            >
              {formatMagnitude(magnitude)}
            </div>
            <div>
              <h4 className="font-bold text-gray-900">{title}</h4>
              <p className="text-sm text-gray-600">{place}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <FaMapPin className="text-gray-500" />
              <span className="text-gray-700">Location:</span>
              <span className="ml-auto font-medium">
                {coordinates[0].toFixed(2)}°, {coordinates[1].toFixed(2)}°
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <FaRulerVertical className="text-gray-500" />
              <span className="text-gray-700">Depth:</span>
              <span className="ml-auto font-medium">{formatDepth(depth)}</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <FaClock className="text-gray-500" />
              <span className="text-gray-700">Time:</span>
              <span className="ml-auto font-medium">{timeAgo}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200">
            <a
              href={`https://earthquake.usgs.gov/earthquakes/eventpage/${earthquake.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              View Details on USGS
            </a>
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default EarthquakeMarker;
