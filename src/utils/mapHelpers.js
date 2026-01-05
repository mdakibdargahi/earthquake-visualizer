// src/utils/mapHelpers.js
export const getMarkerColor = (magnitude) => {
  if (magnitude >= 7) return "#ef4444"; // red-500
  if (magnitude >= 5) return "#f97316"; // orange-500
  if (magnitude >= 3) return "#eab308"; // yellow-500
  return "#22c55e"; // green-500
};

export const getMarkerSize = (magnitude) => {
  if (magnitude >= 7) return 12;
  if (magnitude >= 5) return 9;
  if (magnitude >= 3) return 7;
  return 5;
};

export const getMagnitudeCategory = (magnitude) => {
  if (magnitude >= 7) return "Major";
  if (magnitude >= 5) return "Moderate";
  if (magnitude >= 3) return "Light";
  return "Minor";
};

export const formatDepth = (depth) => {
  return `${depth.toFixed(1)} km`;
};

export const formatMagnitude = (magnitude) => {
  return magnitude.toFixed(1);
};
