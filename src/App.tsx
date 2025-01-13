import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Header from './smartcontract-builder/components/header'
import Dashboard from './smartcontract-builder/pages/dashboard';
import MainPage from './smartcontract-builder/pages/mainPage';
import OracleList from './AImarketplace/pages/oracleLists';
import CreateOracle from './AImarketplace/pages/createOracle';
import DetailOracle from './AImarketplace/pages/detailOracle';
import ContractContextProvider from './smartcontract-builder/context';
import Subscriptions from './AImarketplace/pages/subscriptions';
import OracleContextProvider from './AImarketplace/context';
import { arbitrum_sepolia } from './AImarketplace/blockchain/thirdweb-networks';
import '@rainbow-me/rainbowkit/styles.css';
import './App.css';

const App: React.FC = () => {
    return (
        <OracleContextProvider>
            <ContractContextProvider>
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
            </ContractContextProvider>
        </OracleContextProvider>
    )
}

export default App;