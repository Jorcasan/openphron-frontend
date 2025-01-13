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
      {state.isLoading ? <Loader type={"normal"} /> : <></>}

      <div className="max-w-[1390px] w-full mx-auto">
        <Header />

        <div className="max-w-[1390px] mx-auto px-4 xl:px-0 pt-5 flex">
          <SideBar />

          <div className="md:pl-4 w-full overflow-auto">
            <Steps />

            {isFinalStep ? <ResultPage /> : <Chat />}
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;
