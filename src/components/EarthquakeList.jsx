// src/components/EarthquakeList.jsx
import React from "react";
import { FaRulerVertical, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { formatMagnitude } from "../utils/mapHelpers";

const EarthquakeList = ({ earthquakes, selectedQuake, onSelectQuake }) => {
  const getMagnitudeColor = (magnitude) => {
    if (magnitude >= 7) return "bg-red-100 text-red-800";
    if (magnitude >= 5) return "bg-orange-100 text-orange-800";
    if (magnitude >= 3) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">
          Recent Earthquakes
        </h3>
        <p className="text-sm text-gray-500">
          {earthquakes.length} total events
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {earthquakes.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">
              No earthquakes found with current filters
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {earthquakes.map((quake) => (
              <div
                key={quake.id}
                onClick={() => onSelectQuake(quake)}
                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                  selectedQuake?.id === quake.id
                    ? "bg-blue-50 border-l-4 border-blue-500"
                    : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-lg flex flex-col items-center justify-center ${getMagnitudeColor(
                      quake.magnitude
                    )}`}
                  >
                    <span className="font-bold text-lg">
                      {formatMagnitude(quake.magnitude)}
                    </span>
                    <span className="text-xs">MAG</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">
                      {quake.place}
                    </h4>

                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <FaClock className="text-xs" />
                        <span>{quake.timeAgo}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaRulerVertical className="text-xs" />
                        <span>{quake.depth.toFixed(1)} km deep</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                      <FaMapMarkerAlt />
                      <span>
                        {quake.coordinates[0].toFixed(2)}°,{" "}
                        {quake.coordinates[1].toFixed(2)}°
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          Click on an earthquake to view details on the map
        </p>
      </div>
    </div>
  );
};

export default EarthquakeList;
