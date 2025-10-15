'use client';

import { useState } from 'react';
import { ChartBarIcon, FireIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAccount } from 'wagmi';

interface YieldStrategy {
  id: string;
  name: string;
  protocol: string;
  apy: number;
  tvl: string;
  risk: 'low' | 'medium' | 'high';
  token: string;
  realYield: number;
}

export function YieldFarming() {
  const { isConnected } = useAccount();
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState('100');

  const strategies: YieldStrategy[] = [
    {
      id: '1',
      name: 'USDT Lending Pool',
      protocol: 'X Layer Lend',
      apy: 28.5,
      tvl: '$2.4M',
      risk: 'low',
      token: 'USDT',
      realYield: 4.0,
    },
    {
      id: '2',
      name: 'USDC-USDT LP',
      protocol: 'OKX DEX',
      apy: 35.2,
      tvl: '$5.1M',
      risk: 'low',
      token: 'USDC/USDT',
      realYield: 10.7,
    },
    {
      id: '3',
      name: 'Stablecoin Vault',
      protocol: 'X Vault',
      apy: 42.8,
      tvl: '$1.8M',
      risk: 'medium',
      token: 'USDT',
      realYield: 18.3,
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-green-500 bg-green-500';
      case 'medium':
        return 'text-blue-500 bg-blue-500';
      case 'high':
        return 'text-red-500 bg-red-500';
      default:
        return 'text-gray-500 bg-gray-500';
    }
  };

  const handleDeposit = (strategyId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    setSelectedStrategy(strategyId);
    alert(`Depositing ${depositAmount} USDT into strategy...`);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FireIcon className="w-6 h-6 text-blue-500" />
          Inflation-Indexed Yield Farming
        </h2>
        <div className="text-sm text-gray-400">
          Local Inflation: <span className="text-red-500 font-semibold">24.5%</span>
        </div>
      </div>

      <div className="space-y-4">
        {strategies.map((strategy) => (
          <div
            key={strategy.id}
            className="bg-gray-900 rounded-lg p-5 border border-gray-700 hover:border-blue-500 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">{strategy.name}</h3>
                <p className="text-sm text-gray-400">{strategy.protocol}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(strategy.risk)} bg-opacity-20`}>
                {strategy.risk.toUpperCase()}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">APY</div>
                <div className="text-xl font-bold text-green-500">{strategy.apy}%</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">Real Yield</div>
                <div className="text-xl font-bold text-blue-500">+{strategy.realYield}%</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">TVL</div>
                <div className="text-xl font-bold text-white">{strategy.tvl}</div>
              </div>
            </div>

            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <ChartBarIcon className="w-4 h-4 text-blue-500" />
                <span>
                  Beats inflation by <span className="font-semibold text-blue-500">{strategy.realYield}%</span> annually
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="Amount"
                className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
              <button
                onClick={() => handleDeposit(strategy.id)}
                disabled={!isConnected}
                className={`px-6 py-2 rounded-lg font-medium text-white transition-colors ${
                  isConnected
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-gray-600 cursor-not-allowed'
                }`}
              >
                Deposit
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
        <ShieldCheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-gray-300">
          <span className="font-semibold text-white">X Layer Advantage:</span> Ultra-low gas fees 
          make frequent rebalancing profitable. Earn real yields that outpace inflation with minimal overhead costs.
        </div>
      </div>
    </div>
  );
}
