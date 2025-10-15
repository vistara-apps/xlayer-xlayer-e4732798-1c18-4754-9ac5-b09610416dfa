'use client';

import { WalletConnect } from './WalletConnect';
import { ChartBarIcon } from '@heroicons/react/24/outline';

export function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">XchangeInsight</h1>
              <p className="text-xs text-gray-400">Powered by X Layer</p>
            </div>
          </div>
          <WalletConnect />
        </div>
      </div>
    </header>
  );
}
