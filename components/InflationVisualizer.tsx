'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartBarIcon } from '@heroicons/react/24/outline';

export function InflationVisualizer() {
  const [selectedCurrency, setSelectedCurrency] = useState('NGN');

  // Mock historical data
  const inflationData = [
    { year: '2019', value: 100, purchasing: 100 },
    { year: '2020', value: 87, purchasing: 87 },
    { year: '2021', value: 76, purchasing: 76 },
    { year: '2022', value: 64, purchasing: 64 },
    { year: '2023', value: 53, purchasing: 53 },
    { year: '2024', value: 45, purchasing: 45 },
  ];

  const currencyStats = {
    NGN: { inflation: 24.5, loss: 55 },
    ARS: { inflation: 211.4, loss: 78 },
    TRY: { inflation: 64.8, loss: 62 },
  };

  const stats = currencyStats[selectedCurrency as keyof typeof currencyStats];

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ChartBarIcon className="w-6 h-6 text-blue-500" />
          Inflation Impact Visualizer
        </h2>
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
        >
          <option value="NGN">Nigerian Naira (NGN)</option>
          <option value="ARS">Argentine Peso (ARS)</option>
          <option value="TRY">Turkish Lira (TRY)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Annual Inflation Rate</div>
          <div className="text-3xl font-bold text-red-500">{stats.inflation}%</div>
        </div>
        <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Purchasing Power Loss (5yr)</div>
          <div className="text-3xl font-bold text-red-500">{stats.loss}%</div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
        <h3 className="text-sm font-medium text-gray-300 mb-4">Purchasing Power Over Time</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={inflationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="year" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Line
              type="monotone"
              dataKey="purchasing"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ fill: '#EF4444', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
        <p className="text-sm text-gray-300">
          <span className="font-semibold text-white">What this means:</span> If you had 100,000 {selectedCurrency} in 2019, 
          it would have the purchasing power of only {inflationData[inflationData.length - 1].purchasing},000 {selectedCurrency} today.
        </p>
      </div>
    </div>
  );
}
