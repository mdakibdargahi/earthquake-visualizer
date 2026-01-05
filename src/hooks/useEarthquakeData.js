// src/hooks/useEarthquakeData.js
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { format, formatDistanceToNow } from "date-fns";

const USGS_API_ENDPOINTS = {
  hour: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson",
  day: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson",
  week: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson",
};

const useEarthquakeData = (timeRange = "day") => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const normalizeData = useCallback((earthquakes) => {
    return earthquakes.map((quake) => ({
      id: quake.id || `${quake.properties.time}-${quake.properties.place}`,
      magnitude: quake.properties.mag,
      place: quake.properties.place,
      time: quake.properties.time,
      timestamp: format(new Date(quake.properties.time), "yyyy-MM-dd HH:mm:ss"),
      timeAgo: formatDistanceToNow(new Date(quake.properties.time), {
        addSuffix: true,
      }),
      // USGS coordinates are [longitude, latitude, depth]
      coordinates: [
        quake.geometry.coordinates[1],
        quake.geometry.coordinates[0],
      ],
      depth: quake.geometry.coordinates[2],
      title: quake.properties.title,
      tsunami: quake.properties.tsunami,
      url: quake.properties.url,
    }));
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const endpoint = USGS_API_ENDPOINTS[timeRange];
      const response = await axios.get(endpoint);

      if (response.data?.features) {
        const normalizedData = normalizeData(response.data.features);
        setData(normalizedData);
        setLastUpdated(new Date().toISOString());
      }
    } catch (err) {
      const message = err.response
        ? `Server Error: ${err.response.status}`
        : "Network error. Please check your connection.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [timeRange, normalizeData]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return { data, loading, error, lastUpdated, refetch: fetchData };
};

export default useEarthquakeData;
