// src/components/Loader.jsx
import React from "react";
import { FaSpinner } from "react-icons/fa";

const Loader = ({ message = "Loading earthquake data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <FaSpinner className="animate-spin text-4xl text-blue-500" />
      <p className="text-gray-600 text-lg">{message}</p>
      <p className="text-gray-400 text-sm">Fetching latest data from USGS...</p>
    </div>
  );
};

export default Loader;
