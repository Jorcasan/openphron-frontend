import { QueryClient } from "@tanstack/react-query";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import {
  arbitrum,
  arbitrumSepolia,
  aurora,
  avalanche,
  base,
  baseSepolia,
  boba,
  celo,
  cronos,
  evmos,
  fantom,
  gnosis,
  harmonyOne,
  klaytn,
  mainnet,
  metis,
  moonbeam,
  optimism,
  polygon,
  polygonZkEvm,
  sepolia,
  syscoin,
  telos,
  zksync,
} from "viem/chains";
import { binanceSmartChain, hyperledgerBesu, phronAI, starknet } from "../AImarketplace/blockchain/thirdweb-networks";

export const config = {
  server: process.env.REACT_APP_SERVER_URL || "REACT_APP_SERVER_URLREACT_APP_SERVER_URLREACT_APP_SERVER_URL",
  deploy: process.env.REACT_APP_DEPLOY_URL,
};

export const wagmiConfig = getDefaultConfig({
  appName: "My RainbowKit App",
  projectId: "YOUR_PROJECT_ID",
  chains: [
    mainnet,
    arbitrum,
    phronAI,
    boba,
    aurora,
    avalanche,
    base,
    binanceSmartChain,
    // celo,
    cronos,
    evmos,
    fantom,
    gnosis,
    harmonyOne,
    hyperledgerBesu,
    klaytn,
    metis,
    moonbeam,
    optimism,
    polygonZkEvm,
    polygon,
    starknet,
    syscoin,
    telos,
    zksync
  ],
  // ssr: true, // If your dApp uses server side rendering (SSR)
});

export const queryClient = new QueryClient();

export default config;
