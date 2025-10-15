'use client';

import { useState } from 'react';
import { ArrowsRightLeftIcon, ClockIcon } from '@heroicons/react/24/outline';

interface ExchangeRate {
  pair: string;
  rate: number;
  timestamp: Date;
  change24h: number;
}

export function CurrencyExchange() {
  const [fromCurrency, setFromCurrency] = useState('NGN');
  const [toCurrency, setToCurrency] = useState('USDT');
  const [amount, setAmount] = useState('1000');

  // Mock data - in production, fetch from oracle
  const mockRates: ExchangeRate[] = [
    { pair: 'NGN/USDT', rate: 0.00067, timestamp: new Date(), change24h: -2.3 },
    { pair: 'ARS/USDT', rate: 0.0011, timestamp: new Date(), change24h: -1.8 },
    { pair: 'TRY/USDT', rate: 0.029, timestamp: new Date(), change24h: -0.5 },
  ];

  const currentRate = mockRates.find(r => r.pair === `${fromCurrency}/${toCurrency}`)?.rate || 0.00067;
  const convertedAmount = (parseFloat(amount) * currentRate).toFixed(4);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6">Precise Currency Exchange</h2>
      
      <div className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">From</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              placeholder="Amount"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="NGN">NGN</option>
              <option value="ARS">ARS</option>
              <option value="TRY">TRY</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-blue-500 p-2 rounded-full">
            <ArrowsRightLeftIcon className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">To</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={convertedAmount}
              readOnly
              className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600"
            />
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="USDT">USDT</option>
              <option value="USDC">USDC</option>
            </select>
          </div>
        </div>

        <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-300">Exchange Rate:</span>
            <span className="text-white font-medium">1 {fromCurrency} = {currentRate} {toCurrency}</span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
            <ClockIcon className="w-4 h-4" />
            <span>Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {mockRates.map((rate) => (
          <div key={rate.pair} className="bg-gray-900 rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 mb-1">{rate.pair}</div>
            <div className="text-sm font-medium text-white">{rate.rate}</div>
            <div className={`text-xs ${rate.change24h < 0 ? 'text-red-500' : 'text-green-500'}`}>
              {rate.change24h > 0 ? '+' : ''}{rate.change24h}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
