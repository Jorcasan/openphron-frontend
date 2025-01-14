// const config = {
//   server: process.env.REACT_APP_API_URL || ,
// };

import { QueryClient } from "@tanstack/react-query";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import {
  arbitrum,
  arbitrumSepolia,
  base,
  baseSepolia,
  mainnet,
  optimism,
  polygon,
  sepolia,
} from "viem/chains";

export const config = {
  server: process.env.REACT_APP_SERVER_URL || "http://localhost:9000/api",
  deploy: process.env.REACT_APP_DEPLOY_URL,
};

export const wagmiConfig = getDefaultConfig({
  appName: "My RainbowKit App",
  projectId: "YOUR_PROJECT_ID",
  chains: [
    mainnet,
    polygon,
    optimism,
    arbitrum,
    sepolia,
    arbitrumSepolia,
    base,
    baseSepolia,
  ],
  ssr: true, // If your dApp uses server side rendering (SSR)
});

export const queryClient = new QueryClient();

export default config;
