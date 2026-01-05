// src/components/ErrorMessage.jsx
import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 p-8">
      <FaExclamationTriangle className="text-5xl text-red-500" />
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Something went wrong
        </h3>
        <p className="text-gray-600 mb-4">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
