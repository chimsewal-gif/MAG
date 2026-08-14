'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';

interface WeatherData {
  id: number;
  device_id: string;
  timestamp: string;
  air_temp: number;
  bmp_temp: number | null;
  pressure: number;
  sht_temp: number | null;
  humidity: number;
  max_temp_24h: number | null;
  min_temp_24h: number | null;
  rain_minute_mm_1: number | null;
  rain_minute_mm_2: number | null;
  rain_rolling_mm_1: number | null;
  rain_rolling_mm_2: number | null;
}

export default function Dashboard() {
  const [data, setData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWeatherData();
    
    // Auto-refresh every 60 seconds
    const interval = setInterval(fetchWeatherData, 60000);
    return () => clearInterval(interval);
  }, []);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/weather/latest');
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }
      const result = await response.json();
      setData(result.data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  // Get the latest reading
  const latest = data.length > 0 ? data[0] : null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading weather data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!latest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">No weather data available yet</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Weather Station Dashboard</h1>
        
        {/* Current Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Temperature</h3>
            <p className="text-3xl font-bold text-blue-600">{latest.air_temp.toFixed(1)}°C</p>
            <p className="text-sm text-gray-500">BMP: {latest.bmp_temp?.toFixed(1) || 'N/A'}°C</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Pressure</h3>
            <p className="text-3xl font-bold text-green-600">{latest.pressure.toFixed(1)} hPa</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Humidity</h3>
            <p className="text-3xl font-bold text-purple-600">{latest.humidity.toFixed(1)}%</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">Rainfall (24h)</h3>
            <p className="text-3xl font-bold text-cyan-600">{latest.rain_rolling_mm_1?.toFixed(1) || '0'} mm</p>
          </div>
        </div>

        {/* Extended Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Temperature Extremes (24h)</h3>
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">Max</p>
                <p className="text-2xl font-bold text-red-600">{latest.max_temp_24h?.toFixed(1) || 'N/A'}°C</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Min</p>
                <p className="text-2xl font-bold text-blue-600">{latest.min_temp_24h?.toFixed(1) || 'N/A'}°C</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Rainfall</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Minute</p>
                <p className="text-lg font-bold">{latest.rain_minute_mm_1?.toFixed(1) || '0'} mm</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">24h Rolling</p>
                <p className="text-lg font-bold">{latest.rain_rolling_mm_1?.toFixed(1) || '0'} mm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Readings */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">Recent Readings</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Temp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pressure</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Humidity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rain (24h)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data.slice(0, 10).map((reading) => (
                  <tr key={reading.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {format(new Date(reading.timestamp), 'MMM dd, HH:mm')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{reading.air_temp.toFixed(1)}°C</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{reading.pressure.toFixed(1)} hPa</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{reading.humidity.toFixed(1)}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{reading.rain_rolling_mm_1?.toFixed(1) || '0'} mm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Info */}
        <div className="mt-8 text-sm text-gray-500 text-center">
          Device ID: {latest.device_id}
          <span className="mx-4">•</span>
          Last updated: {format(new Date(latest.timestamp), 'MMMM dd, yyyy HH:mm:ss')}
        </div>
      </div>
    </div>
  );
}