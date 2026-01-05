// src/components/Filters.jsx
import React from "react";
import { FaFilter, FaClock, FaRulerVertical } from "react-icons/fa";

const Filters = ({ filters, onFilterChange }) => {
  const magnitudeOptions = [0, 1, 2, 3, 4, 5, 6, 7];
  const timeRangeOptions = [
    { value: "hour", label: "Past Hour" },
    { value: "day", label: "Past 24 Hours" },
    { value: "week", label: "Past Week" },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center gap-2 mb-4">
        <FaFilter className="text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
      </div>

      <div className="space-y-6">
        {/* Magnitude Filter */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FaRulerVertical className="text-gray-500" />
            <label className="text-gray-700 font-medium">
              Minimum Magnitude
            </label>
            <span className="ml-auto text-blue-600 font-semibold">
              {filters.minMagnitude.toFixed(1)}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="7"
            step="0.1"
            value={filters.minMagnitude}
            onChange={(e) =>
              onFilterChange("minMagnitude", parseFloat(e.target.value))
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            {magnitudeOptions.map((mag) => (
              <span key={mag}>{mag}</span>
            ))}
          </div>
        </div>

        {/* Time Range Filter */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FaClock className="text-gray-500" />
            <label className="text-gray-700 font-medium">Time Range</label>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {timeRangeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onFilterChange("timeRange", option.value)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filters.timeRange === option.value
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">
                {filters.minMagnitude.toFixed(1)}+
              </p>
              <p className="text-xs text-gray-600">Min Magnitude</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">
                {
                  timeRangeOptions.find((t) => t.value === filters.timeRange)
                    ?.label
                }
              </p>
              <p className="text-xs text-gray-600">Time Range</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
