// src/pages/Dashboard.jsx
import React, { useState, useMemo } from "react";
import { FaGlobeAmericas, FaSyncAlt, FaInfoCircle } from "react-icons/fa";
import useEarthquakeData from "../hooks/useEarthquakeData";
import MapView from "../components/MapView";
import Filters from "../components/Filters";
import Legend from "../components/Legend";
import EarthquakeList from "../components/EarthquakeList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const Dashboard = () => {
  const [filters, setFilters] = useState({
    minMagnitude: 4.0,
    timeRange: "day",
  });

  const [selectedQuake, setSelectedQuake] = useState(null);

  const {
    data: allEarthquakes,
    loading,
    error,
    lastUpdated,
    refetch,
  } = useEarthquakeData(filters.timeRange);

  // Filter earthquakes based on magnitude
  const filteredEarthquakes = useMemo(() => {
    return allEarthquakes
      .filter((quake) => quake.magnitude >= filters.minMagnitude)
      .sort((a, b) => b.magnitude - a.magnitude); // Sort by magnitude (highest first)
  }, [allEarthquakes, filters.minMagnitude]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setSelectedQuake(null); // Reset selection when filters change
  };

  const handleSelectQuake = (quake) => {
    setSelectedQuake(quake);
  };

  const handleRefresh = () => {
    refetch();
    setSelectedQuake(null);
  };

  if (loading) {
    return <Loader message="Loading recent earthquake data..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  const stats = {
    total: filteredEarthquakes.length,
    strongest: filteredEarthquakes[0]?.magnitude || 0,
    average:
      filteredEarthquakes.length > 0
        ? (
            filteredEarthquakes.reduce((sum, q) => sum + q.magnitude, 0) /
            filteredEarthquakes.length
          ).toFixed(1)
        : 0,
    latest:
      filteredEarthquakes.length > 0 ? filteredEarthquakes[0]?.timeAgo : "N/A",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <FaGlobeAmericas className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Earthquake Visualizer
                </h1>
                <p className="text-gray-600">
                  Real-time global earthquake monitoring
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <FaSyncAlt className={loading ? "animate-spin" : ""} />
                Refresh Data
              </button>

              <div className="text-sm text-gray-500">
                <p>
                  Last updated:{" "}
                  {lastUpdated
                    ? new Date(lastUpdated).toLocaleTimeString()
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-500 text-sm">Total Earthquakes</p>
            <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-500 text-sm">Strongest Magnitude</p>
            <p className="text-2xl font-bold text-red-600">
              {stats.strongest > 0 ? stats.strongest.toFixed(1) : "N/A"}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-500 text-sm">Average Magnitude</p>
            <p className="text-2xl font-bold text-yellow-600">
              {stats.average}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-500 text-sm">Latest Event</p>
            <p className="text-2xl font-bold text-green-600">{stats.latest}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Legend */}
          <div className="lg:col-span-1 space-y-6">
            <Filters filters={filters} onFilterChange={handleFilterChange} />
            <Legend />

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <FaInfoCircle className="text-blue-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-1">
                    How to Use
                  </h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Click markers for earthquake details</li>
                    <li>• Use slider to filter by magnitude</li>
                    <li>• Select time range for data</li>
                    <li>• List updates in real-time</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden h-[600px]">
              <MapView
                earthquakes={filteredEarthquakes}
                selectedQuake={selectedQuake}
                onQuakeSelect={handleSelectQuake}
              />
            </div>
          </div>

          {/* Right Column - Earthquake List */}
          <div className="lg:col-span-1">
            <div className="h-[600px]">
              <EarthquakeList
                earthquakes={filteredEarthquakes}
                selectedQuake={selectedQuake}
                onSelectQuake={handleSelectQuake}
              />
            </div>
          </div>
        </div>

        {/* Selected Earthquake Details */}
        {selectedQuake && (
          <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                Selected Earthquake Details
              </h3>
              <button
                onClick={() => setSelectedQuake(null)}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg"
              >
                Clear Selection
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Location</p>
                <p className="font-semibold text-lg">{selectedQuake.place}</p>
                <p className="text-gray-500 text-sm">
                  {selectedQuake.coordinates[0].toFixed(3)}°,{" "}
                  {selectedQuake.coordinates[1].toFixed(3)}°
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Magnitude</p>
                <p className="font-semibold text-lg text-green-700">
                  {selectedQuake.magnitude.toFixed(1)}
                </p>
                <p className="text-gray-500 text-sm">
                  Depth: {selectedQuake.depth.toFixed(1)} km
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Time Information</p>
                <p className="font-semibold text-lg">
                  {selectedQuake.timestamp}
                </p>
                <p className="text-gray-500 text-sm">{selectedQuake.timeAgo}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <a
                href={selectedQuake.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                View Full Report on USGS →
              </a>
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg text-center text-gray-600 text-sm">
          <p>
            Data sourced from the{" "}
            <a
              href="https://earthquake.usgs.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              United States Geological Survey (USGS)
            </a>
            . Updates every 5 minutes.
          </p>
          <p className="mt-1">Built with React, Leaflet, and Tailwind CSS</p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
