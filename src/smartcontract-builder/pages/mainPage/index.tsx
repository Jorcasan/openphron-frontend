import React, { useContext } from "react";
// import Header from "../../components/header";
import useContract from "../../hooks/contract";
import { ContractContext } from "../../context";
import Loader from "../../components/loader";
import ResultPage from "./component/result";
import SideBar from "./component/sidebar";
import Steps from "./component/steps";
import Chat from "./component/chat";
import Header from "../../../smartcontract-builder/components/header";
import { SidebarProvider } from "../../../components/ui/sidebar";
import "./index.scss";

const MainPage = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { isFinalStep, results } = useContract();

  return (
    <div className="w-full">
      {state.isLoading ? <Loader type={"normal"} /> : <></>}

      <div className="max-w-[1390px] mx-auto px-4 xl:px-0 pt-5">
        <div className=" flex">
          <SideBar />

          <div className="md:pl-4 w-full overflow-auto">
            <Steps />

            {isFinalStep ? <ResultPage results={results} /> : <Chat />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
