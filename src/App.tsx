import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ThirdwebProvider } from '@thirdweb-dev/react';
import Header from './smartcontract-builder/components/header'
import Dashboard from './smartcontract-builder/pages/dashboard';
import MainPage from './smartcontract-builder/pages/mainPage';
import OracleList from './AImarketplace/pages/oracleLists';
import CreateOracle from './AImarketplace/pages/createOracle';
import DetailOracle from './AImarketplace/pages/detailOracle';
import ContextProvider from './smartcontract-builder/context';
import Subscriptions from './AImarketplace/pages/subscriptions';
import { arbitrum_sepolia } from './AImarketplace/blockchain/thirdweb-networks';
import GlobalContextProvider from './AImarketplace/context';
import './App.css';

const App: React.FC = () => {
    return (
        <ThirdwebProvider activeChain={arbitrum_sepolia}>
            <GlobalContextProvider>
                <ContextProvider>
                    <Router>
                        <Header />
                        <Routes>
                            <Route path="/oracle/detail/:id" element={<DetailOracle />} />
                            <Route path="/create-oracle" element={<CreateOracle />} />
                            <Route path="/oracle" element={<OracleList />} />
                            <Route path='/' element={<Dashboard />} />
                            <Route path='/agent' element={<MainPage />} />
                            <Route path='/subscriptions' element={<Subscriptions />} />
                        </Routes>
                    </Router>
                </ContextProvider>
            </GlobalContextProvider>
        </ThirdwebProvider>
    )
}

export default App;