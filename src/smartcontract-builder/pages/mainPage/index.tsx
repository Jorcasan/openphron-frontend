import React, { useContext } from "react";
// import Header from "../../components/header";
import useContract from "../../hooks/contract";
import { GlobalContext } from "../../context";
import Loader from "../../components/loader";
import ResultPage from "./component/result";
import SideBar from "./component/sidebar";
import Steps from "./component/steps";
import Chat from "./component/chat";
import Header from "../../../smartcontract-builder/components/header";
import { SidebarProvider } from "../../../components/ui/sidebar";
import "./index.scss";

const MainPage = () => {
  const { isFinalStep } = useContract();
  const { state } = useContext(GlobalContext) as ContractContextValue;

  return (
    <>
      <SideBar />
      <div className="w-full flex flex-col justify-between pt-0 gap-6 h-[calc(100vh-56px)]s overflow-auto">
        <div>
          <Header />
          {state.isLoading ? <Loader type={"normal"} /> : <></>}
          {/* <div className="chat-container"> */}
          <div className="w-full">
            <Steps />
          </div>
        </div>
        {isFinalStep ? <ResultPage /> : <Chat />}
      </div>
    </>
  );
};

export default MainPage;
