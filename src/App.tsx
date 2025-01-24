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
                  <Layout>
                    <DetailOracle />
                  </Layout>
                }
              />
              <Route
                path="/create-oracle"
                element={
                  <Layout>
                    <CreateOracle />
                  </Layout>
                }
              />
              <Route
                path="/oracle"
                element={
                  <Layout>
                    <OracleList />
                  </Layout>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <Layout>
                    <Dashboard />
                  </Layout>
                }
              />
              <Route
                path='/'
                element={
                  <Layout>
                    <Signature />
                  </Layout>
                }
              />
              <Route
                path="/agent"
                element={
                  <Layout>
                    <MainPage />
                  </Layout>
                }
              />
              <Route
                path="/subscriptions"
                element={
                  <Layout>
                    <Subscriptions />
                  </Layout>
                }
              />
              <Route
                path="/upgrade"
                element={
                  <Layout>
                    <UpgradeModal />
                  </Layout>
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

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      <>{children}</>
    </>
  );
};
