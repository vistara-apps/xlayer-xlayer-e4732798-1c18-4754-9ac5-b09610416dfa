'use client';

import { useBlockNumber, useBalance, useAccount } from 'wagmi';
import { formatEther } from 'viem';
import { CubeIcon, BoltIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export function NetworkStats() {
  const { address } = useAccount();
  const { data: blockNumber } = useBlockNumber({ watch: true });
  const { data: balance } = useBalance({ address });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-blue-500 bg-opacity-20 p-2 rounded-lg">
            <CubeIcon className="w-5 h-5 text-blue-500" />
          </div>
          <span className="text-sm text-gray-400">Current Block</span>
        </div>
        <div className="text-2xl font-bold text-white">
          {blockNumber ? blockNumber.toString() : '---'}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-green-500 bg-opacity-20 p-2 rounded-lg">
            <BoltIcon className="w-5 h-5 text-green-500" />
          </div>
          <span className="text-sm text-gray-400">Network TPS</span>
        </div>
        <div className="text-2xl font-bold text-white">5,000</div>
      </div>

      <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-blue-500 bg-opacity-20 p-2 rounded-lg">
            <CurrencyDollarIcon className="w-5 h-5 text-blue-500" />
          </div>
          <span className="text-sm text-gray-400">Your OKB Balance</span>
        </div>
        <div className="text-2xl font-bold text-white">
          {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0.0000'}
        </div>
      </div>
    </div>
  );
}
