import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "@rainbow-me/rainbowkit/styles.css";

import Dashboard from "./smartcontract-builder/pages/dashboard";
import OracleList from "./AImarketplace/pages/oracleLists";
import MainPage from "./smartcontract-builder/pages/mainPage";
import CreateOracle from "./AImarketplace/pages/createOracle";
import DetailOracle from "./AImarketplace/pages/detailOracle";
import Subscriptions from "./AImarketplace/pages/subscriptions";
import ContractContextProvider from "./smartcontract-builder/context";
import OracleContextProvider from "./AImarketplace/context";
import Signature from "./smartcontract-builder/components/authentication";
import UpgradeModal from "./smartcontract-builder/pages/mainPage/component/upgrade";
import DashboardLayout from "./components/shared/CustomLayout";
import "./App.css";
import ShareContract from "./smartcontract-builder/pages/mainPage/component/sharedContract";
import AdminDashboard from './pages/admin';
import ApiKey from "./api-key";
import ApikeyContextProvider from "./api-key/context";

const App: React.FC = () => {
  return (
    <ApikeyContextProvider>
      <OracleContextProvider>
        <ContractContextProvider>
          <Router>
            <DashboardLayout>
              <Routes>
                <Route path="/oracle/detail/:id" element={<DetailOracle />} />
                <Route path="/contribute" element={<CreateOracle />} />
                <Route path="/oracle" element={<OracleList />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/" element={<Signature />} />
                <Route path="/agent" element={<MainPage />} />
                <Route path="/subscriptions" element={<Subscriptions />} />
                <Route path="/upgrade" element={<UpgradeModal />} />
                <Route path="/share/:accessToken" element={<ShareContract />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/apikey" element={<ApiKey />} />
              </Routes>
            </DashboardLayout>
          </Router>

        </ContractContextProvider>
      </OracleContextProvider>
    </ApikeyContextProvider>
  );
};

export default App;
