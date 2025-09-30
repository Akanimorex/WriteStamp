
//wallet connect

'use client';
import { ReactNode, useEffect } from 'react';
import '@rainbow-me/rainbowkit/styles.css';
import {
  getDefaultConfig,
  RainbowKitProvider,
} from '@rainbow-me/rainbowkit';
import { WagmiProvider, useChainId } from 'wagmi';
import {
  basecampTestnet,
} from 'wagmi/chains';
import {
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";
import { Chain } from '@rainbow-me/rainbowkit';
import {  CampProvider } from '@campnetwork/origin/react';


//romechain

const romeChain: Chain = {
  id: 121212,
  name: 'RomeChain',
  nativeCurrency: {
    decimals: 18,
    name: 'ROME',
    symbol: 'ROM',
  },
  rpcUrls: {
    default: { http: ['https://esquiline-i.devnet.romeprotocol.xyz/'] },
    public: { http: ['https://esquiline-i.devnet.romeprotocol.xyz/'] },
  },
  blockExplorers: {
    default: { name: 'RomeChain Explorer', url: 'https://romescout-esquiline-ii.devnet.romeprotocol.xyz/' },
  },
  testnet: false,
};


const config = getDefaultConfig({
  appName: 'My RainbowKit App',
  projectId: 'c07a8b898d6fe54dc9fe9fa799a81d07',
  chains: [basecampTestnet, romeChain],
  ssr: true, // If your dApp uses server side rendering (SSR)
});



const queryClient = new QueryClient();


// const ChainGuard = ()=>{
//   const chainId = useChainId();
//   useEffect(() => {
//     if (chainId !== basecampTestnet.id) {
//       alert(`Please switch to Basecamp Testnet to use this dApp.`);  }
      
//   },[chainId]);
//   return null
// }
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
          <RainbowKitProvider>
              {children}
          </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
