'use client';

import { Header } from '@/components/Header';
import { NetworkStats } from '@/components/NetworkStats';
import { CurrencyExchange } from '@/components/CurrencyExchange';
import { InflationVisualizer } from '@/components/InflationVisualizer';
import { StablecoinGateway } from '@/components/StablecoinGateway';
import { YieldFarming } from '@/components/YieldFarming';
import { useAccount } from 'wagmi';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected && (
          <div className="mb-6 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <ExclamationTriangleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-gray-300">
                <span className="font-semibold text-white">Connect your wallet</span> to access all features 
                including real-time exchange rates, stablecoin conversions, and yield farming opportunities on X Layer.
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">
            Real-time Financial Intelligence
          </h1>
          <p className="text-lg text-gray-400">
            Visualize inflation, track precise currency exchange rates, and access DeFi hedging strategies on X Layer
          </p>
        </div>

        <div className="mb-8">
          <NetworkStats />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CurrencyExchange />
          <InflationVisualizer />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StablecoinGateway />
          <YieldFarming />
        </div>

        <div className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Why X Layer?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <div className="text-blue-500 font-bold text-2xl mb-2">5,000 TPS</div>
              <div className="text-sm text-gray-400">Lightning-fast transactions for real-time financial operations</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <div className="text-green-500 font-bold text-2xl mb-2">~$0.001</div>
              <div className="text-sm text-gray-400">Negligible gas fees make micro-transactions viable</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <div className="text-blue-500 font-bold text-2xl mb-2">100% EVM</div>
              <div className="text-sm text-gray-400">Full Ethereum compatibility with OKX ecosystem integration</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-400">
              © 2024 XchangeInsight. Built on X Layer (Chain ID: 196)
            </div>
            <a
              href="https://www.okx.com/explorer/xlayer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
            >
              View on Explorer →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
