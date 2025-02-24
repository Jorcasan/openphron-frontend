import { QueryClient } from "@tanstack/react-query";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import {
  arbitrum,
  arbitrumSepolia,
  aurora,
  auroraTestnet,
  avalanche,
  base,
  baseSepolia,
  berachain,
  berachainTestnet,
  boba,
  bobaSepolia,
  celo,
  cronos,
  cronosTestnet,
  evmos,
  evmosTestnet,
  fantom,
  fantomTestnet,
  gnosis,
  gnosisChiado,
  harmonyOne,
  holesky,
  klaytn,
  mainnet,
  metis,
  moonbeam,
  omax,
  optimism,
  polygon,
  polygonZkEvm,
  sepolia,
  syscoin,
  telos,
  telosTestnet,
  theta,
  zksync,
  zksyncSepoliaTestnet,
} from "viem/chains";
import {
  binanceSmartChain,
  hyperledgerBesu,
  phronAI,
  starknet,
  tron,
} from "../AImarketplace/blockchain/thirdweb-networks";

export const config = {
  server: process.env.REACT_APP_SERVER_URL,
  deploy: process.env.REACT_APP_DEPLOY_URL,
};

export const wagmiConfig = getDefaultConfig({
  appName: "test project",
  projectId: "41b65669546aa8e1a8120e3e2c265386",
  chains: [
    mainnet,
    sepolia,
    arbitrum,
    arbitrumSepolia,
    { ...phronAI, iconUrl: "/images/chains/7744.png" },
    {
      ...berachain,
      iconUrl: "/images/chains/80085.png",
    },
    {
      ...berachainTestnet,
      iconUrl: "/images/chains/80085.png",
    },

    {
      ...tron,
      iconUrl: "/images/chains/728126428.png",
    },
    {
      ...boba,
      iconUrl: "/images/chains/1705655850187.png",
    },
    {
      ...bobaSepolia,
      iconUrl: "/images/chains/1705655850187.png",
    },
    {
      ...aurora,
      iconUrl: "/images/chains/1313161554.png",
    },
    {
      ...auroraTestnet,
      iconUrl: "/images/chains/1313161554.png",
    },
    avalanche,
    base,
    baseSepolia,
    binanceSmartChain,
    // celo,
    cronos,
    cronosTestnet,
    {
      ...evmos,
      iconUrl: "/images/chains/9001.png",
    },
    {
      ...evmosTestnet,
      iconUrl: "/images/chains/9001.png",
    },
    {
      ...fantom,
      iconUrl: "/images/chains/250.png",
    },
    {
      ...fantomTestnet,
      iconUrl: "/images/chains/250.png",
    },
    gnosis,
    {
      ...gnosisChiado,
      iconUrl: "/images/chains/100.jpg",
    },
    {
      ...harmonyOne,
      iconUrl: "/images/chains/1666600000.png",
    },
    hyperledgerBesu,
    klaytn,
    {
      ...metis,
      iconUrl: "/images/chains/1088.png",
    },
    {
      ...moonbeam,
      iconUrl: "/images/chains/1284.png",
    },
    optimism,
    {
      ...polygonZkEvm,
      iconUrl: "/images/chains/137.png",
    },
    polygon,
    {
      ...starknet,
      iconUrl: "/images/chains/2345678.png",
    },
    {
      ...syscoin,
      iconUrl: "/images/chains/57.png",
    },
    {
      ...telos,
      iconUrl: "/images/chains/40.png",
    },
    {
      ...telosTestnet,
      iconUrl: "/images/chains/40.png",
    },
    zksync,
    {
      ...zksyncSepoliaTestnet,
      iconUrl: "/images/chains/324.png",
    },
    holesky,
  ],
  // ssr: true, // If your dApp uses server side rendering (SSR)
});

export const queryClient = new QueryClient();

export default config;
