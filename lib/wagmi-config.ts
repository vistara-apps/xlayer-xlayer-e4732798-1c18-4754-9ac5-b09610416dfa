'use client';

import { createConfig, http } from 'wagmi';
import { xlayer } from './xlayer-config';
import { injected, walletConnect } from 'wagmi/connectors';

const projectId = 'YOUR_WALLETCONNECT_PROJECT_ID';

export const config = createConfig({
  chains: [xlayer],
  connectors: [
    injected({ target: 'metaMask' }),
    walletConnect({ projectId }),
  ],
  transports: {
    [xlayer.id]: http('https://rpc.xlayer.tech'),
  },
  ssr: true,
});
