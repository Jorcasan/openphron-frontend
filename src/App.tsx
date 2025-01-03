import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ThirdwebProvider } from "@thirdweb-dev/react";
import { SidebarProvider } from "./components/ui/sidebar";
import Header from "./smartcontract-builder/components/header";
import Dashboard from "./smartcontract-builder/pages/dashboard";
import MainPage from "./smartcontract-builder/pages/mainPage";
import OracleList from "./AImarketplace/pages/oracleLists";
import CreateOracle from "./AImarketplace/pages/createOracle";
import DetailOracle from "./AImarketplace/pages/detailOracle";
import ContextProvider from "./smartcontract-builder/context";
import Subscriptions from "./AImarketplace/pages/subscriptions";
import { arbitrum_sepolia } from "./AImarketplace/blockchain/thirdweb-networks";
import GlobalContextProvider from "./AImarketplace/context";
import "./App.css";

const App: React.FC = () => {
  return (
    <ThirdwebProvider activeChain={arbitrum_sepolia}>
      <GlobalContextProvider>
        <ContextProvider>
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
                  path="/"
                  element={
                    <Layout>
                      <Dashboard />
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
              </Routes>
            </>
          </Router>
        </ContextProvider>
      </GlobalContextProvider>
    </ThirdwebProvider>
  );
};

export default App;

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <div className="w-full">
      {pathname === "/" ? <Header /> : null}
      {pathname === "/" ? (
        children
      ) : (
        <SidebarProvider>{children}</SidebarProvider>
      )}
    </div>
  );
};
