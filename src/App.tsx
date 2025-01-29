import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Header from "./smartcontract-builder/components/header";
import Dashboard from "./smartcontract-builder/pages/dashboard";
import OracleList from "./AImarketplace/pages/oracleLists";
import MainPage from "./smartcontract-builder/pages/mainPage";
import CreateOracle from "./AImarketplace/pages/createOracle";
import DetailOracle from "./AImarketplace/pages/detailOracle";
import Subscriptions from "./AImarketplace/pages/subscriptions";
import ContractContextProvider from "./smartcontract-builder/context";
import OracleContextProvider from "./AImarketplace/context";
import Signature from "./smartcontract-builder/components/authentication";
import "@rainbow-me/rainbowkit/styles.css";
import "./App.css";
import UpgradeModal from "./smartcontract-builder/pages/mainPage/component/upgrade";
import DashboardLayout from "./components/shared/CustomLayout";

const App: React.FC = () => {
  return (
    <OracleContextProvider>
      <ContractContextProvider>
        <Router>
          <>
            <Routes>
              <Route
                path="/oracle/detail/:id"
                element={
                  <DashboardLayout>
                    <DetailOracle />
                  </DashboardLayout>
                }
              />
              <Route
                path="/create-oracle"
                element={
                  <DashboardLayout>
                    <CreateOracle />
                  </DashboardLayout>
                }
              />
              <Route
                path="/oracle"
                element={
                  <DashboardLayout>
                    <OracleList />
                  </DashboardLayout>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                }
              />
              <Route
                path="/"
                element={
                  <DashboardLayout>
                    <Signature />
                  </DashboardLayout>
                }
              />
              <Route
                path="/agent"
                element={
                  <DashboardLayout>
                    <MainPage />
                  </DashboardLayout>
                }
              />
              <Route
                path="/subscriptions"
                element={
                  <DashboardLayout>
                    <Subscriptions />
                  </DashboardLayout>
                }
              />
              <Route
                path="/upgrade"
                element={
                  <DashboardLayout>
                    <UpgradeModal />
                  </DashboardLayout>
                }
              />
            </Routes>
          </>
        </Router>
      </ContractContextProvider>
    </OracleContextProvider>
  );
};

export default App;

// const Layout = ({ children }: { children: React.ReactNode }) => {
//   return (
//     <>
//       {/* <Header /> */}
//       <>{children}</>
//     </>
//   );
// };
