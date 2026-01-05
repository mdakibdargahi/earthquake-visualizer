// src/components/Legend.jsx
import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const Legend = () => {
  const magnitudeRanges = [
    { min: 7, max: 10, color: "#ef4444", label: "Major (7.0+)" },
    { min: 5, max: 6.9, color: "#f97316", label: "Moderate (5.0-6.9)" },
    { min: 3, max: 4.9, color: "#eab308", label: "Light (3.0-4.9)" },
    { min: 0, max: 2.9, color: "#22c55e", label: "Minor (< 3.0)" },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center gap-2 mb-4">
        <FaMapMarkerAlt className="text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-800">Map Legend</h3>
      </div>

      <div className="space-y-3">
        {magnitudeRanges.map((range, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8">
              <div
                className="rounded-full"
                style={{
                  backgroundColor: range.color,
                  width: `${range.min * 1.5 + 8}px`,
                  height: `${range.min * 1.5 + 8}px`,
                  opacity: 0.8,
                }}
              />
            </div>
            <div>
              <p className="font-medium text-gray-800">{range.label}</p>
              <p className="text-sm text-gray-500">
                Size & color indicate magnitude
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Note:</span> Larger and redder markers
          indicate stronger earthquakes
        </p>
      </div>
    </div>
  );
};

export default Legend;
