'use client';

import { useState } from 'react';
import { ArrowDownIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAccount } from 'wagmi';

export function StablecoinGateway() {
  const { isConnected } = useAccount();
  const [fiatAmount, setFiatAmount] = useState('10000');
  const [selectedFiat, setSelectedFiat] = useState('NGN');
  const [selectedStable, setSelectedStable] = useState('USDT');

  const conversionRate = 0.00067;
  const stableAmount = (parseFloat(fiatAmount) * conversionRate).toFixed(2);
  const fee = (parseFloat(stableAmount) * 0.01).toFixed(2);

  const handleConvert = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    alert('Redirecting to fiat on-ramp partner...');
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6">Stablecoin Conversion Gateway</h2>

      <div className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">You Pay (Fiat)</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={fiatAmount}
              onChange={(e) => setFiatAmount(e.target.value)}
              className="flex-1 bg-gray-800 text-white text-2xl px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              placeholder="10000"
            />
            <select
              value={selectedFiat}
              onChange={(e) => setSelectedFiat(e.target.value)}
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
            <ArrowDownIcon className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <label className="text-sm text-gray-400 mb-2 block">You Receive (Stablecoin)</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={stableAmount}
              readOnly
              className="flex-1 bg-gray-800 text-white text-2xl px-4 py-3 rounded-lg border border-gray-600"
            />
            <select
              value={selectedStable}
              onChange={(e) => setSelectedStable(e.target.value)}
              className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="USDT">USDT</option>
              <option value="USDC">USDC</option>
            </select>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Exchange Rate</span>
            <span className="text-white">1 {selectedFiat} = {conversionRate} {selectedStable}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Network Fee (X Layer)</span>
            <span className="text-green-500">~$0.001 OKB</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Service Fee (1%)</span>
            <span className="text-white">${fee}</span>
          </div>
          <div className="border-t border-gray-700 pt-2 mt-2">
            <div className="flex justify-between font-medium">
              <span className="text-white">Total You Receive</span>
              <span className="text-blue-500">{(parseFloat(stableAmount) - parseFloat(fee)).toFixed(2)} {selectedStable}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleConvert}
          disabled={!isConnected}
          className={`w-full py-4 rounded-lg font-medium text-white transition-colors shadow-lg ${
            isConnected
              ? 'bg-blue-500 hover:bg-blue-600'
              : 'bg-gray-600 cursor-not-allowed'
          }`}
        >
          {isConnected ? 'Convert to Stablecoin' : 'Connect Wallet to Continue'}
        </button>

        <div className="flex items-start gap-3 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
          <ShieldCheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-300">
            <span className="font-semibold text-white">Secure & Fast:</span> Powered by X Layer's 
            5,000 TPS capability with negligible gas fees. Your stablecoins arrive in seconds.
          </div>
        </div>
      </div>
    </div>
  );
}
